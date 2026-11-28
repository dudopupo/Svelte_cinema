import type { PageLoad } from './$types';
import { loadTicketsPage } from '$lib/modules/Tickets';

export const load: PageLoad = async ({ url, fetch, parent }) => {
	const { user } = await parent();
	return loadTicketsPage(url, fetch, user);
};
