import { request, type Fetcher } from '$lib/common/api/client';
import type { CancelCinemaOrderPayload, CinemaOrdersResponse } from '../types';

export function getCinemaOrders(fetcher?: Fetcher) {
	return request<CinemaOrdersResponse>('/cinema/orders', { method: 'GET' }, fetcher);
}

export function cancelCinemaOrder(payload: CancelCinemaOrderPayload, fetcher?: Fetcher) {
	return request<{ success: boolean }>(
		'/cinema/orders/cancel',
		{ method: 'PUT', body: JSON.stringify(payload) },
		fetcher
	);
}
