export const formatPrice = (price: number, currency: string) => {
	const parts = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency,
		currencyDisplay: 'narrowSymbol'
	}).formatToParts(price);
	
	const number = parts
		.filter(p => p.type !== 'currency')
		.map(p => p.value)
		.join('');
	
	const symbol = parts.find(p => p.type === 'currency')?.value ?? currency;
	
	return `${number.trim()} ${symbol}`;
};
