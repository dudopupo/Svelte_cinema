import { request, type Fetcher } from '$lib/common/api/client';
import type { ProfileResponse, UpdateProfilePayload } from '../types';

export function getMe(fetcher?: Fetcher) {
	return request<ProfileResponse>('/users/session', { method: 'GET' }, fetcher);
}

export function updateProfile(payload: UpdateProfilePayload, phone: string, fetcher?: Fetcher) {
	return request<ProfileResponse>(
		'/users/profile',
		{ method: 'PATCH', body: JSON.stringify({ profile: payload, phone }) },
		fetcher
	);
}
