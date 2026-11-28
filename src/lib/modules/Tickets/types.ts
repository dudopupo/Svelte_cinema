import type { BaseResponse } from '$lib/common/api/types';
import type { Film } from '$lib/modules/Films';

export type CinemaTicketStatus = 'paid' | 'cancelled';
export type CinemaOrderStatus = 'paid' | 'canceled';

export interface FilmPerson {
	firstname: string;
	lastname: string;
	middlename?: string;
	phone: string;
}

export interface CinemaTicket {
	_id: string;
	filmId: string;
	orderId: string;
	row: number;
	column: number;
	seance: { date: string; time: string; hall?: string };
	phone: string;
	status: CinemaTicketStatus;
	created?: string;
	updated?: string;
}

export interface CinemaOrder {
	_id: string;
	film: Film;
	orderNumber: number;
	tickets: CinemaTicket[];
	person: FilmPerson;
	status: CinemaOrderStatus;
	created?: string;
	updated?: string;
}

export interface CinemaOrdersResponse extends BaseResponse {
	orders: CinemaOrder[];
}

export interface CancelCinemaOrderPayload {
	orderId: string;
}
