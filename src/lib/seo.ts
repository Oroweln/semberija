import { baseLocale, deLocalizeUrl, locales, localizeUrl } from '#lib/paraglide/runtime.js';

export interface Alternate {
	/** A locale code, or `x-default` for visitors whose language isn't one of ours */
	hreflang: string;
	/** Absolute URL of the page in that language */
	href: string;
}

/**
 * The language versions of a page, for `<link rel="alternate" hreflang>` tags and the sitemap.
 * Search engines need absolute URLs here, so `url` must carry the site's origin. Query string
 * and hash are dropped: alternates point at the page itself, not one state of it.
 */
export function alternates(url: Pick<URL, 'origin' | 'pathname'>): Alternate[] {
	const page = deLocalizeUrl(new URL(url.pathname, url.origin));
	// Paraglide writes a language's home page as /en/, but SvelteKit redirects that to /en
	// (no trailing slashes). Point straight at the final URL: crawlers don't like redirects here.
	const href = (locale: (typeof locales)[number]) => {
		const localized = localizeUrl(page, { locale });
		if (localized.pathname.length > 1 && localized.pathname.endsWith('/')) {
			localized.pathname = localized.pathname.slice(0, -1);
		}
		return localized.href;
	};

	return [
		...locales.map((locale) => ({ hreflang: locale, href: href(locale) })),
		{ hreflang: 'x-default', href: href(baseLocale) }
	];
}
