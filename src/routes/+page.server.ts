import { loadCatalogPage } from '$lib/modules/Films/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
	const data = await loadCatalogPage(fetch);

	if (!data.loadFailed) {
		setHeaders({ 'cache-control': 'public, max-age=60' });
	}

	return data;
};
