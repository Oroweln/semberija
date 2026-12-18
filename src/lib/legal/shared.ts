import { cookieName, cookieMaxAge } from '#lib/paraglide/runtime.js';

/** Date the legal texts last changed (YYYY-MM-DD). Update it whenever you edit them. */
export const LEGAL_UPDATED = '2026-12-16';

/**
 * The language cookie Paraglide sets (the 'cookie' strategy in vite.config.ts). The cookie
 * policy reads its name and lifetime from here, so the text stays correct if they change.
 */
export const languageCookie = { name: cookieName, days: Math.round(cookieMaxAge / 86_400) };

/** A paragraph, or a bullet list */
export type Block = string | { list: string[] };

export interface LegalSection {
	heading: string;
	body: Block[];
}

export interface LegalDoc {
	title: string;
	description: string;
	intro: string;
	sections: LegalSection[];
}

export interface LegalTexts {
	/** Registered office address, written for this language */
	officeAddress: string;
	registerName: string;
	ui: {
		lastUpdated: string;
		companyHeading: string;
		navLabel: string;
		name: string;
		office: string;
		register: string;
		regNumber: string;
		taxId: string;
		established: string;
		email: string;
		privacyEmail: string;
	};
	privacy: LegalDoc;
	cookies: LegalDoc;
	terms: LegalDoc;
	legal: LegalDoc;
}
