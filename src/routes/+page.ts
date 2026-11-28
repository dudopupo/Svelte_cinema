import type { PageLoad } from './$types';
import { loadCatalogPage } from '$lib/modules/Films';

export const load: PageLoad = async ({ fetch }) => loadCatalogPage(fetch);
