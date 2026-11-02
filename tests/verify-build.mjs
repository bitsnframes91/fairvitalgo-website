import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
const root = path.resolve('dist');
const origin = 'https://fairvitalgo.de';
const locales = ['de', 'en', 'es'];
const pages = ['', 'support', 'privacy', 'terms', 'impressum', 'account-deletion'];
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name))),
    )
  ).flat();
}
const htmlFiles = (await walk(root)).filter((f) => f.endsWith('.html'));
const routeFile = (p) => path.join(root, p.replace(/^\//, ''), p.endsWith('/') ? 'index.html' : '');
const titles = new Set();
for (const locale of locales)
  for (const page of pages) {
    const route = `/${[locale === 'de' ? '' : locale, page].filter(Boolean).join('/')}${page || locale !== 'de' ? '/' : ''}`;
    const $ = load(await readFile(routeFile(route), 'utf8'));
    assert.equal($('html').attr('lang'), locale, route);
    const title = $('title').text();
    assert.ok(title);
    assert.ok(!titles.has(title), `duplicate title ${title}`);
    titles.add(title);
    assert.equal($('link[rel=canonical]').attr('href'), origin + route);
    assert.ok($('meta[name=description]').attr('content').length > 30);
    assert.equal($('link[hreflang]').length, 4);
    assert.equal($('h1').length, 1);
    assert.equal($('a[href="#"]').length, 0);
    assert.equal($('a[href*="apps.apple.com"],a[href*="play.google.com"]').length, 0);
    assert.equal($('.language-switcher a').length, 3);
    for (const target of locales) {
      const suffix = [target === 'de' ? '' : target, page].filter(Boolean).join('/');
      assert.equal(
        $(`.language-switcher a[lang="${target}"]`).attr('href'),
        suffix ? `/${suffix}/` : '/',
      );
    }
    for (const legal of ['privacy', 'terms', 'impressum', 'account-deletion'])
      assert.ok($(`footer a[href="/${locale === 'de' ? '' : `${locale}/`}${legal}/"]`).length);
    if (page === 'account-deletion') {
      assert.ok($('a[href^="mailto:"][href*="subject="]').length);
      assert.ok($('.draft-notice').length);
    }
  }
for (const file of htmlFiles) {
  const $ = load(await readFile(file, 'utf8'));
  assert.equal($('script:not([src])').length, 0, `Inline scripts break production CSP in ${file}`);
  assert.doesNotMatch($.text(), /Ã[\u0080-\u00ff]|â[—€]|�/, `Encoding corruption in ${file}`);
  const route =
    '/' +
    path
      .relative(root, file)
      .replaceAll(path.sep, '/')
      .replace(/index\.html$/, '');
  for (const element of $('[href],[src]').toArray()) {
    const value = $(element).attr('href') ?? $(element).attr('src');
    if (!value || /^(mailto:|tel:|data:)/.test(value)) continue;
    const url = new URL(value, origin + route);
    if (url.origin !== origin) continue;
    const target = routeFile(decodeURIComponent(url.pathname));
    try {
      await access(target);
    } catch {
      throw Error(`Broken link ${value} in ${file}`);
    }
    if (url.hash && target.endsWith('.html')) {
      const dest = load(await readFile(target, 'utf8'));
      assert.ok(
        dest(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).length,
        `Missing fragment ${value}`,
      );
    }
  }
  assert.equal($('script[src^="http"]').length, 0);
}
const sitemapIndex = await readFile('dist/sitemap-index.xml', 'utf8');
assert.match(sitemapIndex, /sitemap-0.xml/);
const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
for (const locale of locales)
  for (const page of pages) {
    const suffix = [locale === 'de' ? '' : locale, page].filter(Boolean).join('/');
    assert.ok(sitemap.includes(origin + (suffix ? `/${suffix}/` : '/')));
  }
assert.match(
  await readFile('dist/robots.txt', 'utf8'),
  /Sitemap: https:\/\/fairvitalgo.de\/sitemap-index.xml/,
);
console.log(
  `Verified 18 required routes, ${htmlFiles.length} HTML pages, metadata, language switching, assets, fragments and internal links.`,
);
