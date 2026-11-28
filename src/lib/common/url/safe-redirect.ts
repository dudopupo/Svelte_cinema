/**
 * Only same-origin absolute paths are allowed after sign-in. Protocol-relative
 * and backslash paths are rejected to avoid open redirects.
 */
export function safeRedirectPath(value: string | null | undefined, fallback = '/'): string {
	if (!value) return fallback;

	let decoded: string;
	try {
		decoded = decodeURIComponent(value);
	} catch {
		return fallback;
	}

	if (
		!decoded.startsWith('/') ||
		decoded.startsWith('//') ||
		decoded.startsWith('/auth') ||
		decoded.includes('\\')
	) {
		return fallback;
	}

	return decoded;
}
