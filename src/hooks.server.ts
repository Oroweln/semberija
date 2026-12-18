import type { Handle } from '@sveltejs/kit/hooks';
import { sequence } from '@sveltejs/kit/hooks';
import { paraglideMiddleware } from '#lib/paraglide/server.js';

// Detects the language per request and fills %paraglide.lang% in app.html.
// Serbian is written in Latin script on this site, so <html lang> says so.
const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ locale }) =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%paraglide.lang%', locale === 'sr' ? 'sr-Latn' : locale)
		})
	);

// Pages were renamed to match the navbar labels. Old URLs (and their sub-pages and
// query strings) permanently redirect to the new ones so links and bookmarks keep working.
// Exact paths first, then prefixes.
const renamedExact: Record<string, string> = {
	'/b2b/dijaspora-mreza': '/b2b-povezivanje/medjunarodna-saradnja',
	// Legal pages moved to the template's URLs. GDPR is part of the privacy policy now;
	// the disclaimer is part of the terms (and the independence statement is on /legal).
	'/legal/privacy': '/privacy',
	'/legal/terms': '/terms',
	'/legal/cookies': '/cookies',
	'/legal/gdpr': '/privacy',
	'/legal/disclaimer': '/terms'
};
const renamedPrefix: Record<string, string> = {
	'/firme': '/kompanije',
	'/kategorije': '/djelatnosti',
	'/mreza': '/poslovni-direktorijum',
	'/b2b': '/b2b-povezivanje',
	'/umrezavanje': '/poslovni-upiti',
	'/oglasi': '/promocija-kompanija',
	'/usluge': '/digitalne-usluge',
	'/prilike': '/poslovne-prilike'
};

function renamedPath(path: string): string | null {
	if (renamedExact[path]) return renamedExact[path];
	for (const [from, to] of Object.entries(renamedPrefix)) {
		if (path === from || path.startsWith(from + '/')) return to + path.slice(from.length);
	}
	return null;
}

const handleRedirects: Handle = ({ event, resolve }) => {
	const moved = renamedPath(event.url.pathname);
	if (moved) {
		return new Response(null, { status: 301, headers: { Location: moved + event.url.search } });
	}
	return resolve(event);
};

const handleSecurityHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// HTTP Strict Transport Security
	// Tells browsers to always use HTTPS for 1 year, including subdomains
	response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

	// X-Frame-Options — prevents clickjacking by disallowing framing from other origins
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');

	// X-Content-Type-Options — prevents MIME-type sniffing
	response.headers.set('X-Content-Type-Options', 'nosniff');

	// Referrer-Policy — controls how much referrer info is sent with requests
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	// Permissions-Policy — restricts browser features not needed by this site
	response.headers.set(
		'Permissions-Policy',
		'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
	);

	// Content-Security-Policy is NOT set here — SvelteKit generates it (with a nonce for
	// its inline hydration script) from the `csp` option in vite.config.ts.

	return response;
};

export const handle: Handle = sequence(handleRedirects, handleParaglide, handleSecurityHeaders);
