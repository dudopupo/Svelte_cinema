import { loadTicketsPage } from '$lib/modules/Tickets/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, fetch, locals }) => {
	return loadTicketsPage(url, fetch, locals.user);
};
