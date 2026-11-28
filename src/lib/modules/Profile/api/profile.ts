import { request, type Fetcher } from '$lib/common/api/client';
import type { ProfileResponse, UpdateProfilePayload } from '../types';

export function getMe(fetcher?: Fetcher) {
	return request<ProfileResponse>('/api/auth/me', { method: 'GET' }, fetcher);
}

export function updateProfile(payload: UpdateProfilePayload, fetcher?: Fetcher) {
	return request<ProfileResponse>(
		'/api/auth/me',
		{ method: 'PATCH', body: JSON.stringify(payload) },
		fetcher
	);
}
