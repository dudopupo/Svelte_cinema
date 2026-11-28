import { request, type Fetcher } from '$lib/common/api/client';
import type { AuthOtpResponse, SignInPayload, SignInResponse } from '../types';

export function requestOtp(phone: string, fetcher?: Fetcher) {
	return request<AuthOtpResponse>(
		'/api/auth/otp',
		{ method: 'POST', body: JSON.stringify({ phone }) },
		fetcher
	);
}

export function signIn(payload: SignInPayload, fetcher?: Fetcher) {
	return request<SignInResponse>(
		'/api/auth/sign-in',
		{ method: 'POST', body: JSON.stringify(payload) },
		fetcher
	);
}

export function signOut(fetcher?: Fetcher) {
	return request<{ success: boolean }>('/api/auth/sign-out', { method: 'POST' }, fetcher);
}
