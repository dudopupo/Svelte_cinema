import type { PageLoad } from './$types';
import { requireUser } from '$lib/modules/Auth';

export const load: PageLoad = async ({ parent, url }) => {
	const { user } = await parent();
	return { user: requireUser(user, url) };
};
