import { json } from '@sveltejs/kit';
import { fetchFilm } from '$lib/modules/Films/index.server';

export async function GET({ params }) {
	try {
		const result = await fetchFilm(params.filmId);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] film failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
