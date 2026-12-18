// @ts-check
// Compresses and resizes the .jpg/.jpeg/.png files in static/, including subfolders.
// Run by hand: node scripts/optimize-images.js
import sharp from 'sharp';
import { readdirSync, statSync, renameSync, writeFileSync } from 'fs';
import { join, extname, sep } from 'path';

const STATIC_DIR = join(process.cwd(), 'static');
const EXTS = ['.jpg', '.jpeg', '.png'];

// Hero/background images: shown full-width, need more resolution.
// Paths relative to static/, with forward slashes, e.g. 'images/hero.jpg'.
/** @type {string[]} */
const HERO_IMAGES = [
	//placeholder
];

/** @param {number} bytes */
function formatSize(bytes) {
	return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)}MB` : `${(bytes / 1024).toFixed(0)}KB`;
}

const files = readdirSync(STATIC_DIR, { recursive: true })
	.map((f) => String(f).split(sep).join('/'))
	.filter((f) => EXTS.includes(extname(f).toLowerCase()));

let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
	const filePath = join(STATIC_DIR, file);
	const sizeBefore = statSync(filePath).size;
	totalBefore += sizeBefore;

	const isHero = HERO_IMAGES.includes(file);
	const isPng = extname(file).toLowerCase() === '.png';

	const maxWidth = isHero ? 1920 : 1000;
	const quality = isHero ? 82 : 78;

	try {
		const instance = sharp(filePath).resize({ width: maxWidth, withoutEnlargement: true });

		const buffer = isPng
			? await instance.png({ compressionLevel: 9, effort: 10 }).toBuffer()
			: await instance.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();

		// Only write if we actually made it smaller
		if (buffer.length < sizeBefore) {
			// Write the encoded bytes as-is (no second encode), via a temp file so a crash
			// can't leave a half-written image behind.
			const tmpPath = filePath + '.tmp';
			writeFileSync(tmpPath, buffer);
			renameSync(tmpPath, filePath);
			totalAfter += buffer.length;
			const saved = (((sizeBefore - buffer.length) / sizeBefore) * 100).toFixed(0);
			console.log(`  ✓ ${file.padEnd(55)} ${formatSize(sizeBefore)} → ${formatSize(buffer.length)}  (-${saved}%)`);
		} else {
			totalAfter += sizeBefore;
			console.log(`  – ${file} (already optimised, skipped)`);
		}
	} catch (err) {
		totalAfter += sizeBefore;
		console.error(`  ✗ ${file}: ${err instanceof Error ? err.message : err}`);
	}
}

if (files.length === 0) {
	console.log('No .jpg/.jpeg/.png files found in static/.');
} else {
	console.log(
		`\nTotal: ${formatSize(totalBefore)} → ${formatSize(totalAfter)}  (saved ${((1 - totalAfter / totalBefore) * 100).toFixed(0)}%)`
	);
}
