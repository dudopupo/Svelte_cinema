import { json } from '@sveltejs/kit';
import { backendFetch } from '$lib/server/backend';

export async function GET({ params }) {
	try {
		const result = await backendFetch<{ success?: boolean; reason?: string }>(
			`/cinema/film/${encodeURIComponent(params.filmId)}/schedule`
		);
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] schedule failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
