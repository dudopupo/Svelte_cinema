import type { Film, Rating } from '../types';
import { capitalize } from '$lib/common/format/text';

const AGE_RATING_LABELS: Record<Rating, string> = {
	g: '0+',
	pg: '6+',
	pg13: '12+',
	r: '16+',
	nc17: '18+'
};

const HALL_LABELS: Record<string, string> = {
	red: 'Красный зал',
	green: 'Зелёный зал',
	blue: 'Синий зал'
};

export function formatGenres(genres: string[]): string {
	return capitalize(genres.join(', '));
}

export function hallLabel(name: string): string {
	const key = name.trim().toLowerCase();
	if (HALL_LABELS[key]) return HALL_LABELS[key];
	return /зал$/i.test(name) ? name : `${name} зал`;
}

/** "Красный", "Зелёный", "Синий" — short hall name used on ticket cards. */
export function hallShortLabel(name: string): string {
	return hallLabel(name).replace(/\s+зал$/i, '');
}

export function ageRatingLabel(rating: Rating): string {
	return AGE_RATING_LABELS[rating] ?? '';
}

export function filmRating(film: Pick<Film, 'userRatings'>): string {
	return film.userRatings.kinopoisk || film.userRatings.imdb || '—';
}
