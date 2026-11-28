import { getFilms } from '$lib/api/cinema';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	try {
		const response = await getFilms(fetch);
		return { films: response.films, loadFailed: false };
	} catch (error) {
		console.error('[catalog] failed to load films', error);
		return { films: [], loadFailed: true };
	}
};
