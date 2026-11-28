import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { Fetcher } from '$lib/common/api/client';
import type { User } from '$lib/modules/Auth';
import { requireUser } from '$lib/modules/Auth/index.server';
import {
	getFilm,
	getFilmSchedule,
	type Film,
	type FilmHall,
	type FilmSchedule
} from '$lib/modules/Films';
import type { BookingContacts } from '../store/booking.svelte';
import { parseBookingStep, type BookingStep } from '../utils/booking';

export interface BookingPageData {
	film: Film;
	date: string;
	time: string;
	hall: FilmHall;
	step: BookingStep;
	contacts: BookingContacts;
}

function contactsFromUser(user: User): BookingContacts {
	return {
		firstname: user.firstname ?? '',
		lastname: user.lastname ?? '',
		middlename: user.middlename ?? '',
		phone: user.phone,
		city: user.city ?? '',
		email: user.email ?? ''
	};
}

export async function loadBookingPage(
	url: URL,
	fetcher: Fetcher,
	sessionUser: User | null
): Promise<BookingPageData> {
	const filmId = url.searchParams.get('filmId') ?? '';
	const date = url.searchParams.get('date') ?? '';
	const hallName = url.searchParams.get('hall') ?? '';
	const time = url.searchParams.get('time') ?? '';
	const step = parseBookingStep(url.searchParams.get('step'));

	if (!filmId || !date || !hallName || !time) {
		throw redirect(307, resolve('/'));
	}

	const user = requireUser(sessionUser, url);

	let film: Film;
	let schedules: FilmSchedule[];

	try {
		[film, schedules] = await Promise.all([
			getFilm(filmId, fetcher).then((response) => response.film),
			getFilmSchedule(filmId, fetcher).then((response) => response.schedules)
		]);
	} catch (err) {
		console.warn('[buy] failed to load film or schedule', filmId, err);
		throw error(404, 'Фильм не найден');
	}

	const day = schedules.find((item) => item.date === date);
	const seance = day?.seances.find((item) => item.time === time && item.hall.name === hallName);

	if (!seance) {
		throw redirect(307, resolve('/film/[id]', { id: film.id }));
	}

	return {
		film,
		date,
		time,
		hall: seance.hall,
		step,
		contacts: contactsFromUser(user)
	};
}
