// @ts-check
/**
 * Keeps the browser sourcemaps, but out of the public build/client/ folder.
 *
 * Two parts:
 * 1. stashClientSourcemaps(), a Vite plugin registered in vite.config.ts. During the client build it
 *    moves every .map file into .svelte-kit/sourcemaps/client/. That happens BEFORE adapter-node
 *    copies the client build into build/client/ and records its list of static files. If the maps
 *    were moved after that, the server would still list them and answer 500 (with an error in the
 *    logs) every time a browser with DevTools open asks for one.
 * 2. Run directly (`node scripts/stash-sourcemaps.js`, the last step of `npm run build`): moves the
 *    stashed maps into build/debug/client/, keeping their paths. build/debug/ travels with the rest
 *    of build/ when deploying, but the server never serves it.
 *
 * Server maps in build/server/ are left alone: they're never served, and
 * `node --enable-source-maps` uses them for readable error traces.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const STASH = '.svelte-kit/sourcemaps/client';
const TARGET = 'build/debug/client';
const PUBLIC = 'build/client';

/** @returns {import('vite').Plugin} */
export function stashClientSourcemaps() {
	return {
		name: 'stash-client-sourcemaps',
		apply: 'build',
		applyToEnvironment: (environment) => environment.name === 'client',
		buildStart() {
			fs.rmSync(STASH, { recursive: true, force: true });
		},
		writeBundle(options, bundle) {
			if (!options.dir) return;
			for (const { fileName } of Object.values(bundle)) {
				if (!fileName.endsWith('.map')) continue;
				const to = path.join(STASH, fileName);
				fs.mkdirSync(path.dirname(to), { recursive: true });
				fs.renameSync(path.join(options.dir, fileName), to);
			}
		}
	};
}

/**
 * @param {string} dir
 * @returns {string[]} paths of the .map files under dir
 */
function findMaps(dir) {
	if (!fs.existsSync(dir)) return [];
	return /** @type {string[]} */ (fs.readdirSync(dir, { recursive: true }))
		.filter((file) => file.endsWith('.map'))
		.map((file) => path.join(dir, file));
}

function main() {
	const stashed = findMaps(STASH);

	fs.rmSync(TARGET, { recursive: true, force: true });
	if (stashed.length > 0) {
		fs.mkdirSync(path.dirname(TARGET), { recursive: true });
		fs.cpSync(STASH, TARGET, { recursive: true });
		fs.rmSync(STASH, { recursive: true, force: true });
	}
	console.log(`Sourcemaps: ${stashed.length} browser .map files moved to ${TARGET}/`);

	// Safety net: nothing in the public folder may be a sourcemap
	const leaked = findMaps(PUBLIC);
	if (leaked.length > 0) {
		console.error(`Sourcemaps: ${leaked.length} .map files are still public in ${PUBLIC}/:`);
		for (const file of leaked) console.error(`  ${file}`);
		process.exit(1);
	}
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
	main();
}
