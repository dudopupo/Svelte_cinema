import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { safeRedirectPath } from '$lib/utils/auth';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, url }) => {
	const redirectTo = safeRedirectPath(url.searchParams.get('redirectTo'), resolve('/'));

	const { user } = await parent();
	if (user) throw redirect(307, redirectTo);

	return { redirectTo };
};
