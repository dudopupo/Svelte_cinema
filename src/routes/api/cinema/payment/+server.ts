import { json } from '@sveltejs/kit';
import type { CreateCinemaPaymentPayload } from '$lib/api/types';
import { backendFetch } from '$lib/server/backend';

export async function POST({ request }) {
	let payload: CreateCinemaPaymentPayload;

	try {
		payload = await request.json();
	} catch {
		return json({ success: false, reason: 'Некорректный запрос' }, { status: 400 });
	}

	// Старый бэкенд принимает сеанс только как { date, time } — поле hall отбрасываем.
	const seance = payload?.seance ? { date: payload.seance.date, time: payload.seance.time } : {};

	try {
		const result = await backendFetch<{ success?: boolean; reason?: string }>('/cinema/payment', {
			method: 'POST',
			body: { ...payload, seance }
		});
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] payment failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
