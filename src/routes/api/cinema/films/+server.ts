import { json } from '@sveltejs/kit';
import { backendFetch } from '$lib/server/backend';

export async function GET() {
	try {
		const result = await backendFetch<{ success?: boolean; reason?: string }>('/cinema/films');
		return json(result.data ?? { success: false, reason: 'Пустой ответ сервера' }, {
			status: result.status
		});
	} catch (error) {
		console.error('[cinema] films failed', error);
		return json({ success: false, reason: 'Сервис недоступен' }, { status: 502 });
	}
}
