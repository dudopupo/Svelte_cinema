import { describe, expect, it } from 'vitest';
import { ageRatingLabel, filmRating, formatGenres, hallLabel, hallShortLabel } from './format';

describe('film format utilities', () => {
	it('capitalizes the first genre only', () => {
		expect(formatGenres(['фэнтези', 'приключения', 'боевик'])).toBe('Фэнтези, приключения, боевик');
	});

	it('maps hall names to russian labels', () => {
		expect(hallLabel('Red')).toBe('Красный зал');
		expect(hallLabel('green')).toBe('Зелёный зал');
		expect(hallLabel('Blue')).toBe('Синий зал');
		expect(hallLabel('Красный зал')).toBe('Красный зал');
	});

	it('builds short hall names', () => {
		expect(hallShortLabel('Red')).toBe('Красный');
		expect(hallShortLabel('Синий зал')).toBe('Синий');
	});

	it('maps age ratings and picks the kinopoisk value', () => {
		expect(ageRatingLabel('pg13')).toBe('12+');
		expect(ageRatingLabel('nc17')).toBe('18+');
		expect(filmRating({ userRatings: { kinopoisk: '8.7', imdb: '8.8' } })).toBe('8.7');
	});
});
