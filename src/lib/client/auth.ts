// Client-side session token storage. The static SPA cannot use an httpOnly
// cookie, so the JWT returned by `/users/signin` is kept in localStorage and
// sent back as `Authorization: Bearer <token>` (see `$lib/api/client.ts`).
export const TOKEN_KEY = 'session_token';

export function getToken(): string | null {
	if (typeof localStorage === 'undefined') return null;

	try {
		return localStorage.getItem(TOKEN_KEY);
	} catch {
		return null;
	}
}

export function setToken(token: string): void {
	try {
		localStorage.setItem(TOKEN_KEY, token);
	} catch {
		// ignore storage errors (e.g. private mode)
	}
}

export function clearToken(): void {
	try {
		localStorage.removeItem(TOKEN_KEY);
	} catch {
		// ignore storage errors
	}
}
