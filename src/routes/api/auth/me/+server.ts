import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
	forgetSessionProfile,
	getSessionProfile,
	SESSION_COOKIE
} from '$lib/modules/Auth/index.server';
import { updateUserProfile } from '$lib/modules/Profile/index.server';
import type { UpdateProfilePayload } from '$lib/modules/Profile';

const PROFILE_FIELDS = ['firstname', 'middlename', 'lastname', 'email', 'city'] as const;

export const GET: RequestHandler = async ({ cookies }) => {
	const token = cookies.get(SESSION_COOKIE);
	if (!token) return json({ success: false, reason: 'Не авторизован' }, { status: 401 });

	const profile = await getSessionProfile(token);
	if (profile.unauthorized) {
		cookies.delete(SESSION_COOKIE, { path: '/' });
		return json({ success: false, reason: 'Не авторизован' }, { status: 401 });
	}
	if (!profile.user) {
		return json({ success: false, reason: 'Не удалось загрузить профиль' }, { status: 502 });
	}

	return json({ success: true, user: profile.user });
};

export const PATCH: RequestHandler = async ({ request, cookies, locals }) => {
	const token = cookies.get(SESSION_COOKIE);
	if (!token) return json({ success: false, reason: 'Не авторизован' }, { status: 401 });

	let body: UpdateProfilePayload;
	try {
		body = await request.json();
	} catch {
		return json({ success: false, reason: 'Некорректный запрос' }, { status: 400 });
	}

	const session = await getSessionProfile(token);
	if (session.unauthorized) {
		cookies.delete(SESSION_COOKIE, { path: '/' });
		return json({ success: false, reason: 'Не авторизован' }, { status: 401 });
	}
	if (!session.user) {
		return json({ success: false, reason: 'Не удалось загрузить профиль' }, { status: 502 });
	}

	const profile: UpdateProfilePayload = {};
	for (const field of PROFILE_FIELDS) {
		if (typeof body?.[field] === 'string') profile[field] = body[field]!.trim();
	}

	try {
		const result = await updateUserProfile(token, profile, session.user);

		if (!result.ok || !result.data?.success) {
			return json(
				{ success: false, reason: result.data?.reason ?? 'Не удалось обновить профиль' },
				{ status: result.status }
			);
		}

		forgetSessionProfile(token);
		locals.user = result.data.user ?? locals.user;
		return json({ success: true, user: result.data.user ?? locals.user });
	} catch (error) {
		console.error('[auth] update profile failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
};
