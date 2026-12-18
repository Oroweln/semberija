import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-node';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { defineConfig } from 'vite';
import { stashClientSourcemaps } from './scripts/stash-sourcemaps.js';

export default defineConfig({
	// Sourcemaps are kept as a backup and for readable server errors. The browser ones are moved
	// out of the public build/client/ into build/debug/client/ (see scripts/stash-sourcemaps.js).
	build: {
		sourcemap: true
	},
	plugins: [
		stashClientSourcemaps(),
		sveltekit({
			adapter: adapter(),

			// A tab opened before a deploy still has the old build's code, whose files the deploy
			// removed, so its next link click would show the error page. Check for a new version
			// every 5 minutes (default: hourly); the root +layout.svelte then turns the next click
			// into a full page load.
			version: { pollInterval: 5 * 60_000 },

			// Content-Security-Policy. SvelteKit adds a nonce (or a hash, on prerendered
			// pages) for its own inline hydration script, so script-src needs no 'unsafe-inline'.
			// To load anything from another domain (analytics, maps, embeds), add it here.
			csp: {
				mode: 'auto',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					// 'unsafe-inline' is kept for styles: Svelte uses inline style="" attributes.
					// Kit skips adding hashes to a directive that has it, so it keeps working.
					'style-src': ['self', 'unsafe-inline'],
					// Fonts are self-hosted from static/fonts/, so no external font hosts. Keep them in
					// static/: fonts bundled from src/ or a package get inlined as data: URLs and blocked.
					'font-src': ['self'],
					'img-src': ['self', 'data:'],
					'connect-src': ['self'],
					'frame-ancestors': ['self'],
					'base-uri': ['self'],
					'form-action': ['self'],
					'object-src': ['none']
				}
			}
		}),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			// Language lives in the URL: / is the base locale (sr), /en/…, /it/…, /ru/…, /de/…
			// the others. An unprefixed visit falls back to the cookie from an earlier choice,
			// then the browser's language, then Serbian.
			// Keep in sync with the "i18n:compile" script in package.json, which compiles the
			// messages for `npm run check` (svelte-check doesn't run Vite or this plugin).
			strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale']
		})
	]
});
