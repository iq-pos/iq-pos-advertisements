// Crops the screenshots in reference/ and writes web-ready copies to public/images.
// Run "npm run images" after replacing a screenshot, and check the crop values below.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = 'public/images';

// crop: [left, top, width, height] removes browser bars, phone bars and black edges.
const SCREENSHOTS = [
  { name: 'quick-sale', file: 'reference/iqposmenusandcart.png', crop: [11, 0, 1556, 968] },
  { name: 'kitchen', file: 'reference/kitchen display.png', crop: [0, 3, 1553, 967] },
  { name: 'sales-history', file: 'reference/backoffce sale management.png', crop: [345, 92, 1530, 878] },
];
const WIDTHS = [480, 800, 1200];

await mkdir(OUT, { recursive: true });

const jobs = SCREENSHOTS.flatMap(({ name, file, crop: [left, top, width, height] }) =>
  [...WIDTHS, width].flatMap((w) => {
    const image = () => sharp(file).extract({ left, top, width, height }).resize({ width: w });
    return [
      image().avif({ quality: 60 }).toFile(`${OUT}/${name}-${w}.avif`),
      image().webp({ quality: 82 }).toFile(`${OUT}/${name}-${w}.webp`),
    ];
  })
);

const LOGO = 'reference/logo.png';
const mark = () => sharp(LOGO).extract({ left: 160, top: 335, width: 925, height: 585 }).flatten({ background: '#fff' });
const icon = (size) => sharp(LOGO).extract({ left: 110, top: 115, width: 1030, height: 1030 }).flatten({ background: '#fff' }).resize(size);
jobs.push(
  mark().resize({ width: 160 }).webp({ quality: 90 }).toFile(`${OUT}/logo.webp`),
  icon(48).png().toFile('public/favicon.png'),
  icon(180).png().toFile('public/apple-touch-icon.png'),
  icon(512).png({ palette: true }).toFile('public/icon-512.png')
);

await Promise.all(jobs);
console.log(`Wrote ${jobs.length} images.`);
