import { requireUser } from '$lib/modules/Auth/index.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
	const user = requireUser(locals.user, url);
	return { user };
};
