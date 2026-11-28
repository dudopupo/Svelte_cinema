import { json } from '@sveltejs/kit';
import { fetchFilms } from '$lib/modules/Films/index.server';

export async function GET() {
	try {
		const result = await fetchFilms();
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] films failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
