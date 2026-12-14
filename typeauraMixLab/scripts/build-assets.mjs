import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');

await mkdir(publicDir, { recursive: true });

const ogSvg = await readFile(resolve(root, 'src/assets/og-image.svg'));
await sharp(ogSvg).png({ quality: 90 }).toFile(resolve(publicDir, 'og-image.png'));

const faviconSvg = await readFile(resolve(publicDir, 'favicon.svg'));
const iconSizes = [
  { name: 'favicon-32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

for (const icon of iconSizes) {
  await sharp(faviconSvg, { density: 384 })
    .resize(icon.size, icon.size)
    .png()
    .toFile(resolve(publicDir, icon.name));
}

console.log('Generated og-image.png and app icons.');
