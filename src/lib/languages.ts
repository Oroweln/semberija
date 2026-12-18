import type { Locale } from '#lib/paraglide/runtime.js';

// Each language is named in its own language (not translated), for the language switchers
// in Nav and Footer. Record<Locale, …>: adding a locale in project.inlang/settings.json fails
// `npm run check` until it has a name here.
export const languageNames: Record<Locale, string> = {
	sr: 'Srpski',
	en: 'English',
	it: 'Italiano',
	ru: 'Русский',
	de: 'Deutsch'
};
