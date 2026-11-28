const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTHS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

export function formatScheduleDate(value: string): string {
	const match = /^(\d{2})\.(\d{2})\.(\d{2})$/.exec(value);
	if (!match) return value;

	const [, day, month, year] = match;
	const date = new Date(2000 + Number(year), Number(month) - 1, Number(day));

	return `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

export function formatSeanceDateTime(date: string, time: string): string {
	return `${formatScheduleDate(date)}, ${time}`;
}
