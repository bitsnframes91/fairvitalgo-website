import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
const csp = readFileSync('deploy/nginx/fairvitalgo-security.conf', 'utf8').match(
  /Content-Security-Policy "([^"]+)"/,
)![1]!;
test.beforeEach(async ({ page }) => {
  await page.route('**/*', async (route) => {
    if (!route.request().isNavigationRequest()) return route.continue();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        'content-security-policy': csp.replace('; upgrade-insecure-requests', ''),
      },
    });
  });
});
test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'wait' });
});
for (const width of [375, 430, 768, 1024, 1440]) {
  test(`homepage layout and navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 950 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Deine Gesundheit.');
    await expect(page.locator('.hero-art img')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    if (width <= 1100) {
      const button = page.locator('[data-menu]');
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(button).toBeFocused();
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await button.click();
      await page.locator('.nav-links a').first().click();
      await expect(button).toHaveAttribute('aria-expanded', 'false');
    } else await expect(page.locator('.nav-links')).toBeVisible();
    const first = page.locator('#faq details').first();
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(page.locator('.hero .store[aria-disabled=true]')).toHaveCount(2);
    await page.locator('summary').first().blur();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
  });
}
for (const [locale, prefix, term] of [
  ['de', '', 'Passwort'],
  ['en', '/en', 'password'],
  ['es', '/es', 'contraseña'],
]) {
  test(`support search, metadata, accessibility and locale ${locale}`, async ({ page }) => {
    await page.goto(`${prefix}/support/`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    const input = page.locator('#support-search');
    await input.fill(term);
    expect(await page.locator('[data-answer]:visible').count()).toBeGreaterThan(0);
    expect(await page.locator('[data-answer]:visible').count()).toBeLessThan(18);
    await input.fill('zzzz-no-results');
    await expect(page.locator('[data-search-empty]')).toBeVisible();
    await page.locator('[data-clear-search]').click();
    await expect(page.locator('[data-answer]:visible')).toHaveCount(18);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
    await page.locator('.language-switcher a[lang="es"]').click();
    await expect(page).toHaveURL(/\/es\/support\/$/);
  });
}
test('homepage and legal accessibility, contact and no failed resources', async ({ page }) => {
  const failures: string[] = [];
  page.on('pageerror', (e) => failures.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) failures.push(r.url());
  });
  for (const route of ['/', '/account-deletion/', '/privacy/', '/terms/', '/impressum/']) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
    if (route !== '/') await expect(page.locator('.draft-notice').first()).toBeVisible();
    expect(await page.locator('a[href="#"]').count()).toBe(0);
  }
  expect(failures).toEqual([]);
});
test('secondary page layouts, keyboard accordion and genuine 404', async ({ page }) => {
  for (const width of [375, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    for (const route of ['/support/', '/en/privacy/', '/es/account-deletion/']) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  }
  await page.goto('/support/');
  const summary = page.locator('[data-answer] summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-answer]').first()).toHaveAttribute('open', '');
  await page.setViewportSize({ width: 375, height: 950 });
  await page.screenshot({ path: 'test-results/support-375.png', fullPage: true });
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Diese Seite');
});
