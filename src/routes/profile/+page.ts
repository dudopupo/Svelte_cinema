import { requireUser } from '$lib/client/guards';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, url }) => {
	const { user } = await parent();
	const current = requireUser(user, url);
	return { user: current };
};
