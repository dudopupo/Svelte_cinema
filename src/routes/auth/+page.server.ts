import { loadAuthPage } from '$lib/modules/Auth/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url, locals }) => {
	return loadAuthPage(url, locals.user);
};
