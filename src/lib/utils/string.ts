export function slugify(title: string) {
	return title
		.toLowerCase()
		.trim()
		.replace(/\./g, '-')
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
}

export function truncate(str: string, maxLength: number) {
	if (!str || str.length <= maxLength) return str;
	return str.slice(0, maxLength) + '...';
}
