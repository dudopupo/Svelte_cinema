import { loadFilmPage } from '$lib/modules/Films/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, fetch }) => {
	return loadFilmPage(params.id, fetch);
};
