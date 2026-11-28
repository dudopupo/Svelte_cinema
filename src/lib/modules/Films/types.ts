import type { BaseResponse } from '$lib/common/api/types';

export type Rating = 'g' | 'pg' | 'pg13' | 'r' | 'nc17';
export type Profession = 'actor' | 'director';

export interface Country {
	id: number;
	code: string;
	code2: string;
	name: string;
}

export interface FilmStaff {
	id: string;
	professions: Profession[];
	fullName: string;
	photo: string;
}

export interface FilmUserRating {
	kinopoisk: string;
	imdb: string;
}

export interface Film {
	id: string;
	name: string;
	originalName: string;
	description: string;
	releaseDate: string;
	actors: FilmStaff[];
	directors: FilmStaff[];
	runtime: number;
	ageRating: Rating;
	genres: string[];
	userRatings: FilmUserRating;
	img: string;
	country?: Country;
}

export type FilmHallCellType = 'econom' | 'comfort' | 'blocked' | 'paid';

export interface FilmHallCell {
	price: number;
	type: FilmHallCellType;
}

export interface FilmHall {
	name: string;
	places: FilmHallCell[][];
}

export interface FilmSeance {
	time: string;
	hall: FilmHall;
}

export interface FilmSchedule {
	date: string;
	seances: FilmSeance[];
}

export interface FilmsResponse extends BaseResponse {
	films: Film[];
}

export interface FilmResponse extends BaseResponse {
	film: Film;
}

export interface ScheduleResponse extends BaseResponse {
	schedules: FilmSchedule[];
}
