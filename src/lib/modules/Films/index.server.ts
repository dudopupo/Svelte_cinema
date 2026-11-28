import { error } from '@sveltejs/kit';
import type { Fetcher } from '$lib/common/api/client';
import { backendFetch } from '$lib/common/server/backend';
import { getFilm, getFilmSchedule, getFilms } from './api/films';
import type { Film, FilmSchedule } from './types';

export function fetchFilms() {
	return backendFetch<{ success?: boolean; reason?: string }>('/cinema/films');
}

export function fetchFilm(filmId: string) {
	return backendFetch<{ success?: boolean; reason?: string }>(
		`/cinema/film/${encodeURIComponent(filmId)}`
	);
}

export function fetchFilmSchedule(filmId: string) {
	return backendFetch<{ success?: boolean; reason?: string }>(
		`/cinema/film/${encodeURIComponent(filmId)}/schedule`
	);
}

export interface CatalogPageData {
	films: Film[];
	loadFailed: boolean;
}

export interface FilmPageData {
	film: Film;
	schedules: FilmSchedule[];
	scheduleFailed: boolean;
}

export async function loadCatalogPage(fetcher: Fetcher): Promise<CatalogPageData> {
	try {
		const response = await getFilms(fetcher);
		return { films: response.films, loadFailed: false };
	} catch (err) {
		console.error('[catalog] failed to load films', err);
		return { films: [], loadFailed: true };
	}
}

export async function loadFilmPage(id: string, fetcher: Fetcher): Promise<FilmPageData> {
	let film: Film;

	try {
		const response = await getFilm(id, fetcher);
		film = response.film;
	} catch (err) {
		console.warn('[film] failed to load film', id, err);
		throw error(404, 'Фильм не найден');
	}

	let schedules: FilmSchedule[] = [];
	let scheduleFailed = false;

	try {
		const response = await getFilmSchedule(id, fetcher);
		schedules = response.schedules;
	} catch (err) {
		console.warn('[film] failed to load schedule', id, err);
		scheduleFailed = true;
	}

	return { film, schedules, scheduleFailed };
}
