import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('test-results', { recursive: true });
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless', '--no-sandbox'],
});
try {
  for (const formFactor of ['mobile', 'desktop']) {
    const report = await lighthouse('http://127.0.0.1:4321/', {
      port: chrome.port,
      output: 'html',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...(formFactor === 'desktop'
        ? {
            formFactor: 'desktop',
            screenEmulation: {
              mobile: false,
              width: 1440,
              height: 900,
              deviceScaleFactor: 1,
              disabled: false,
            },
            throttling: {
              rttMs: 40,
              throughputKbps: 10240,
              cpuSlowdownMultiplier: 1,
              requestLatencyMs: 0,
              downloadThroughputKbps: 0,
              uploadThroughputKbps: 0,
            },
          }
        : {}),
    });
    await writeFile(`test-results/lighthouse-${formFactor}.html`, report.report);
    await writeFile(
      `test-results/lighthouse-${formFactor}.json`,
      JSON.stringify(report.lhr, null, 2),
    );
    console.log(
      formFactor,
      JSON.stringify(
        Object.fromEntries(
          Object.entries(report.lhr.categories).map(([key, value]) => [
            key,
            Math.round(value.score * 100),
          ]),
        ),
      ),
    );
    console.log(
      'Opportunities',
      Object.entries(report.lhr.audits)
        .filter(
          ([, audit]) =>
            audit.score !== null &&
            audit.score < 1 &&
            ['numeric', 'binary'].includes(audit.scoreDisplayMode),
        )
        .map(([key, audit]) => `${key}: ${audit.displayValue ?? audit.title}`)
        .join('; '),
    );
  }
} finally {
  await Promise.resolve(chrome.kill());
}
