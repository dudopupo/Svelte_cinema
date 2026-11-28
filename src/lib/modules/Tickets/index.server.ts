import { backendFetch } from '$lib/common/server/backend';

export { loadTicketsPage, type TicketsPageData } from './server/load';

export function fetchOrders(token: string) {
	return backendFetch<{ success?: boolean; reason?: string }>('/cinema/orders', { token });
}

export function cancelOrder(token: string, orderId: string) {
	return backendFetch<{ success?: boolean; reason?: string }>('/cinema/orders/cancel', {
		method: 'PUT',
		token,
		body: { orderId }
	});
}
