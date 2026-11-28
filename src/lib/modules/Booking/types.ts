import type { BaseResponse } from '$lib/common/api/types';
import type { CinemaOrder, FilmPerson } from '$lib/modules/Tickets';

export interface CreateCinemaPaymentPayload {
	filmId: string;
	person: FilmPerson;
	debitCard: {
		pan: string;
		expireDate: string;
		cvv: string;
	};
	seance: { date: string; time: string; hall?: string };
	tickets: Array<{ row: number; column: number }>;
}

export interface PaymentResponse extends BaseResponse {
	order: CinemaOrder;
}
