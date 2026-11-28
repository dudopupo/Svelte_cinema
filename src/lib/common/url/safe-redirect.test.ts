import { describe, expect, it } from 'vitest';
import { safeRedirectPath } from './safe-redirect';

describe('safeRedirectPath', () => {
	it('allows only local redirect targets', () => {
		expect(safeRedirectPath('/tickets')).toBe('/tickets');
		expect(safeRedirectPath('%2Ftickets%3Ftab%3Dhistory')).toBe('/tickets?tab=history');
		expect(safeRedirectPath('//evil.example')).toBe('/');
		expect(safeRedirectPath('https://evil.example')).toBe('/');
		expect(safeRedirectPath('/\\evil.example')).toBe('/');
		expect(safeRedirectPath('/auth')).toBe('/');
		expect(safeRedirectPath(null, '/profile')).toBe('/profile');
	});
});
