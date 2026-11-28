import { json } from '@sveltejs/kit';
import { fetchFilmSchedule } from '$lib/modules/Films/index.server';

export async function GET({ params }) {
	try {
		const result = await fetchFilmSchedule(params.filmId);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] schedule failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
