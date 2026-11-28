import { request, type Fetcher } from '$lib/common/api/client';
import type { CreateCinemaPaymentPayload, PaymentResponse } from '../types';

export function createCinemaPayment(payload: CreateCinemaPaymentPayload, fetcher?: Fetcher) {
	return request<PaymentResponse>(
		'/api/cinema/payment',
		{ method: 'POST', body: JSON.stringify(payload) },
		fetcher
	);
}
