import { json } from '@sveltejs/kit';
import { payForBooking } from '$lib/modules/Booking/index.server';
import type { CreateCinemaPaymentPayload } from '$lib/modules/Booking';

export async function POST({ request }) {
	let payload: CreateCinemaPaymentPayload;

	try {
		payload = await request.json();
	} catch {
		return json({ success: false, reason: 'Некорректный запрос' }, { status: 400 });
	}

	try {
		const result = await payForBooking(payload);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] payment failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
