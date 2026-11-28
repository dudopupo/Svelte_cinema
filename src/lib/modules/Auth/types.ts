import type { BaseResponse } from '$lib/common/api/types';

export interface User {
	_id: string;
	phone: string;
	firstname?: string;
	middlename?: string;
	lastname?: string;
	email?: string;
	city?: string;
}

export interface AuthOtpResponse extends BaseResponse {
	retryDelay?: number;
}

export interface SignInPayload {
	phone: string;
	code: number | string;
}

export interface SignInResponse extends BaseResponse {
	token?: string;
	user: User;
}

export interface SessionResponse extends BaseResponse {
	user: User;
}
