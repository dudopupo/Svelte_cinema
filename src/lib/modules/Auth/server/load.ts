import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { User } from '../types';
import { safeRedirectPath } from '$lib/common/url/safe-redirect';

export interface AuthPageData {
	redirectTo: string;
}

export function loadAuthPage(url: URL, sessionUser: User | null): AuthPageData {
	const redirectTo = safeRedirectPath(url.searchParams.get('redirectTo'), resolve('/'));

	if (sessionUser) {
		throw redirect(307, redirectTo);
	}

	return { redirectTo };
}
