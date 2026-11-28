const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function phoneDigits(value: string): string {
	return value.replace(/\D/g, '');
}

export function isPhoneValid(value: string): boolean {
	return phoneDigits(value).length >= 10;
}

export function isEmailValid(value: string): boolean {
	return EMAIL_PATTERN.test(value.trim());
}
