import type { PageLoad } from './$types';
import { loadBookingPage } from '$lib/modules/Booking';

export const load: PageLoad = async ({ url, fetch, parent }) => {
	const { user } = await parent();
	return loadBookingPage(url, fetch, user);
};
