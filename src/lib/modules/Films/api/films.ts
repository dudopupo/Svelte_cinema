import { request, type Fetcher } from '$lib/common/api/client';
import type { FilmResponse, FilmsResponse, ScheduleResponse } from '../types';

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
