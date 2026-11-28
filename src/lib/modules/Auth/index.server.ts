import {
	backendFetch,
	extractSessionToken,
	SESSION_COOKIE,
	SESSION_MAX_AGE
} from '$lib/common/server/backend';
import type { AuthOtpResponse, SignInResponse } from './types';

export { SESSION_COOKIE, SESSION_MAX_AGE, extractSessionToken };
export { forgetSessionProfile, getSessionProfile } from './server/session';
export { authUrl, requireUser } from './server/guards';
export { loadAuthPage, type AuthPageData } from './server/load';

export function requestOtpCode(phone: string) {
	return backendFetch<AuthOtpResponse>('/auth/otp', {
		method: 'POST',
		body: { phone }
	});
}

export function signInUser(phone: string, code: number) {
	return backendFetch<SignInResponse>('/users/signin', {
		method: 'POST',
		body: { phone, code }
	});
}
