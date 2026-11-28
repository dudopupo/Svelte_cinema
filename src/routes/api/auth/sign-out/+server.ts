import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { SESSION_COOKIE } from '$lib/server/backend';
import { forgetSessionProfile } from '$lib/server/session';

// У старого бэкенда нет endpoint выхода: JWT без срока действия отзывается
// только на клиенте — удалением cookie сессии.
export const POST: RequestHandler = async ({ cookies }) => {
	const token = cookies.get(SESSION_COOKIE);

	if (token) forgetSessionProfile(token);

	cookies.delete(SESSION_COOKIE, { path: '/' });

	return json({ success: true });
};
