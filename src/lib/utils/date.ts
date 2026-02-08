export const formatDateRange = (start: string, end: string) => {
	const startDate = new Date(start);
	const endDate = new Date(end);
	const formatter = new Intl.DateTimeFormat('en', {month: 'short', year: 'numeric'});
	return `${formatter.format(startDate)} - ${formatter.format(endDate)}`;
};

export const formatDate = (dateStr: string) => {
	const date = new Date(dateStr);
	const formatter = new Intl.DateTimeFormat('en', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
	});
	return `${formatter.format(date)}`;
};
