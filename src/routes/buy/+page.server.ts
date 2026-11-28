import { loadBookingPage } from '$lib/modules/Booking/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, fetch, locals }) => {
	return loadBookingPage(url, fetch, locals.user);
};
