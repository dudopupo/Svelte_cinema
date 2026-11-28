import { json } from '@sveltejs/kit';
import { backendFetch, SESSION_COOKIE } from '$lib/server/backend';

export async function GET({ cookies }) {
	const token = cookies.get(SESSION_COOKIE);
	if (!token) return json({ success: false, reason: 'Необходима авторизация' }, { status: 401 });

	try {
		const result = await backendFetch<{ success?: boolean; reason?: string }>('/cinema/orders', {
			token
		});
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] orders failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
