import { describe, expect, it } from 'vitest';
import { formatMoney } from './money';

describe('money format', () => {
	it('formats money in rubles without decimals', () => {
		const formatted = formatMoney(1250);
		expect(formatted).toContain('1');
		expect(formatted).toContain('250');
		expect(formatted).toContain('₽');
	});
});
