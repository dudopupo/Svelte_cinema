import { backendFetch } from '$lib/common/server/backend';
import type { User } from '$lib/modules/Auth';
import type { ProfileResponse, UpdateProfilePayload } from './types';

export function updateUserProfile(token: string, profile: UpdateProfilePayload, user: User) {
	return backendFetch<ProfileResponse>('/users/profile', {
		method: 'PATCH',
		token,
		// The legacy backend expects a nested profile object and the phone.
		body: { profile, phone: user.phone }
	});
}
