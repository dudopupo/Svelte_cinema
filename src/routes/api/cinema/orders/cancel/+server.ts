import { json } from '@sveltejs/kit';
import { backendFetch, SESSION_COOKIE } from '$lib/server/backend';

export async function PUT({ request, cookies }) {
	const token = cookies.get(SESSION_COOKIE);
	if (!token) return json({ success: false, reason: 'Необходима авторизация' }, { status: 401 });

	let payload: { orderId?: string };

	try {
		payload = await request.json();
	} catch {
		return json({ success: false, reason: 'Некорректный запрос' }, { status: 400 });
	}

	if (!payload?.orderId) {
		return json({ success: false, reason: 'Не указан заказ' }, { status: 400 });
	}

	try {
		const result = await backendFetch<{ success?: boolean; reason?: string }>(
			'/cinema/orders/cancel',
			{
				method: 'PUT',
				token,
				body: { orderId: payload.orderId }
			}
		);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] cancel failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
