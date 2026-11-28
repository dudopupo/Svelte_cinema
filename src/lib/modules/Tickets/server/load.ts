import { redirect } from '@sveltejs/kit';
import { ApiError, type Fetcher } from '$lib/common/api/client';
import { authUrl, requireUser } from '$lib/modules/Auth/index.server';
import type { User } from '$lib/modules/Auth';
import { getCinemaOrders } from '../api/orders';
import type { CinemaOrder } from '../types';

export interface TicketsPageData {
	orders: CinemaOrder[];
	loadFailed: boolean;
}

export async function loadTicketsPage(
	url: URL,
	fetcher: Fetcher,
	sessionUser: User | null
): Promise<TicketsPageData> {
	requireUser(sessionUser, url);

	try {
		const { orders } = await getCinemaOrders(fetcher);
		return { orders, loadFailed: false };
	} catch (error) {
		if (error instanceof ApiError && error.status === 401) {
			throw redirect(307, authUrl(url));
		}

		console.warn('[tickets] failed to load orders', error);
		return { orders: [], loadFailed: true };
	}
}
