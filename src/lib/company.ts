/**
 * The company that operates Semberija.app. Shown on the legal pages (/privacy, /cookies,
 * /terms, /legal) and read by every legal text in src/lib/legal/. Never hard-code these
 * details anywhere else.
 */
export const company = {
	name: 'Zoe Milano d.o.o.',
	street: 'Španskih boraca 22D',
	postalCode: '11070',
	/** Matični broj (MB), Serbian Business Registers Agency */
	registrationNumber: '21307548',
	/** PIB */
	taxId: '110155135',
	/** YYYY-MM-DD */
	established: '2017-07-26',
	email: 'info@zoemilano.com',
	privacyEmail: 'privacy@zoemilano.com'
} as const;
