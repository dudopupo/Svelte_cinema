import { request, type Fetcher } from './client';
import type {
	CancelCinemaOrderPayload,
	CinemaOrdersResponse,
	CreateCinemaPaymentPayload,
	FilmResponse,
	FilmsResponse,
	PaymentResponse,
	ScheduleResponse
} from './types';

export function getFilms(fetcher?: Fetcher) {
	return request<FilmsResponse>('/cinema/films', { method: 'GET' }, fetcher);
}

export function getFilm(filmId: string, fetcher?: Fetcher) {
	return request<FilmResponse>(
		`/cinema/film/${encodeURIComponent(filmId)}`,
		{ method: 'GET' },
		fetcher
	);
}

export function getFilmSchedule(filmId: string, fetcher?: Fetcher) {
	return request<ScheduleResponse>(
		`/cinema/film/${encodeURIComponent(filmId)}/schedule`,
		{ method: 'GET' },
		fetcher
	);
}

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
