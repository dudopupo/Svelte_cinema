import { json } from '@sveltejs/kit';
import { SESSION_COOKIE } from '$lib/modules/Auth/index.server';
import { fetchOrders } from '$lib/modules/Tickets/index.server';

export async function GET({ cookies }) {
	const token = cookies.get(SESSION_COOKIE);
	if (!token) return json({ success: false, reason: 'Необходима авторизация' }, { status: 401 });

	try {
		const result = await fetchOrders(token);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] orders failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
