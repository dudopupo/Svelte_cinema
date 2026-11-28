import { backendFetch } from '$lib/common/server/backend';
import type { CreateCinemaPaymentPayload } from './types';

export { loadBookingPage, type BookingPageData } from './server/load';

export function payForBooking(payload: CreateCinemaPaymentPayload) {
	// The legacy backend accepts a seance only as { date, time }.
	const seance = payload?.seance ? { date: payload.seance.date, time: payload.seance.time } : {};

	return backendFetch<{ success?: boolean; reason?: string }>('/cinema/payment', {
		method: 'POST',
		body: { ...payload, seance }
	});
}
