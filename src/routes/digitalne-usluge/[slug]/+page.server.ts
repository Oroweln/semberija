import type { Actions } from './$types';
import { handleEnquiry } from '#lib/server/enquiry.js';

export const actions: Actions = {
	default: async ({ request }) => handleEnquiry(request, 'Upit za digitalne usluge')
};
