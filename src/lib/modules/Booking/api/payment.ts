import { request, type Fetcher } from '$lib/common/api/client';
import type { CreateCinemaPaymentPayload, PaymentResponse } from '../types';

export function createCinemaPayment(payload: CreateCinemaPaymentPayload, fetcher?: Fetcher) {
	// The backend accepts the seance only as { date, time } — drop `hall`.
	const seance = payload.seance
		? { date: payload.seance.date, time: payload.seance.time }
		: { date: '', time: '' };

	return request<PaymentResponse>(
		'/cinema/payment',
		{ method: 'POST', body: JSON.stringify({ ...payload, seance }) },
		fetcher
	);
}
