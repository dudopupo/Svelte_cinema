import { describe, expect, it } from 'vitest';
import { formatScheduleDate, formatSeanceDateTime } from './date';

describe('date format', () => {
	it('formats schedule dates as a short russian weekday', () => {
		expect(formatScheduleDate('23.11.26')).toBe('Пн, 23 ноя');
		expect(formatScheduleDate('29.11.26')).toBe('Вс, 29 ноя');
	});

	it('keeps malformed dates untouched', () => {
		expect(formatScheduleDate('not-a-date')).toBe('not-a-date');
	});

	it('combines date and time for a seance', () => {
		expect(formatSeanceDateTime('23.11.26', '12:15')).toBe('Пн, 23 ноя, 12:15');
	});
});
