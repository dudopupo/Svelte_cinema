const moneyFormatter = new Intl.NumberFormat('ru-RU', {
	style: 'currency',
	currency: 'RUB',
	maximumFractionDigits: 0
});

export function formatMoney(value: number): string {
	return moneyFormatter.format(value);
}
