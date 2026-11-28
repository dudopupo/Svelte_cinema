import { ApiError, request, type Fetcher } from './client';
import { clearToken, getToken, setToken } from '$lib/client/auth';
import type {
	AuthOtpResponse,
	ProfileResponse,
	SignInPayload,
	SignInResponse,
	UpdateProfilePayload,
	User
} from './types';

export function requestOtp(phone: string, fetcher?: Fetcher) {
	return request<AuthOtpResponse>(
		'/auth/otp',
		{ method: 'POST', body: JSON.stringify({ phone }) },
		fetcher
	);
}

export async function signIn(payload: SignInPayload, fetcher?: Fetcher) {
	const response = await request<SignInResponse>(
		'/users/signin',
		{ method: 'POST', body: JSON.stringify(payload) },
		fetcher
	);

	if (response.token) setToken(response.token);

	return response;
}

export function signOut() {
	clearToken();
	return { success: true };
}

export async function getCurrentUser(fetcher?: Fetcher): Promise<User | null> {
	if (!getToken()) return null;

	try {
		const response = await request<ProfileResponse>('/users/session', { method: 'GET' }, fetcher);
		return response.user ?? null;
	} catch (error) {
		if (error instanceof ApiError && error.status === 401) clearToken();
		return null;
	}
}

export function updateProfile(payload: UpdateProfilePayload, phone: string, fetcher?: Fetcher) {
	return request<ProfileResponse>(
		'/users/profile',
		{ method: 'PATCH', body: JSON.stringify({ profile: payload, phone }) },
		fetcher
	);
}
