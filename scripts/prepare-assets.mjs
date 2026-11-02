import sharp from 'sharp';
import { writeFile, copyFile } from 'node:fs/promises';
await sharp('src/assets/logo.png')
  .resize(565)
  .webp({ quality: 88 })
  .toFile('public/images/logo.webp');
for (const width of [480, 800]) {
  await sharp('src/assets/brand-produce.png')
    .resize(width)
    .webp({ quality: 80 })
    .toFile(`public/images/brand-produce-${width}.webp`);
  await sharp('src/assets/brand-produce.png')
    .resize(width)
    .avif({ quality: 58 })
    .toFile(`public/images/brand-produce-${width}.avif`);
}
const logo = await sharp('src/assets/logo.png').resize(560).toBuffer();
const art = await sharp('src/assets/brand-produce.png').resize({ height: 600 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#f2f7e9' } })
  .composite([
    { input: logo, left: 55, top: 220 },
    { input: art, left: 680, top: 15 },
  ])
  .png()
  .toFile('public/images/social-preview.png');
await sharp('src/assets/logo.png')
  .resize(64, 64, { fit: 'contain', background: 'white' })
  .png()
  .toFile('public/favicon.png');
await copyFile('node_modules/@fontsource/plus-jakarta-sans/LICENSE', 'public/font-license.txt');
await writeFile(
  'public/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: https://fairvitalgo.de/sitemap-index.xml\n',
);
