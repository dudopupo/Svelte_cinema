import type { PageLoad } from './$types';
import { loadFilmPage } from '$lib/modules/Films';

export const load: PageLoad = async ({ params, fetch }) => loadFilmPage(params.id, fetch);
