import type { PageLoad } from './$types';
import { loadAuthPage } from '$lib/modules/Auth';

export const load: PageLoad = async ({ parent, url }) => {
	const { user } = await parent();
	return loadAuthPage(url, user);
};
