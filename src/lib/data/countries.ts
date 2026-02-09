interface Country {
	id: string;
	value: string;
	label: string;
}

export default function getCountries(): Country[] {
	return [
		{id: "argentina", value: "Argentina", label: "Argentina"},
		{id: "austria", value: "Austria", label: "Austria"},
		{id: "azerbaijan", value: "Azerbaijan", label: "Azerbaijan"},
		{id: "canada", value: "Canada", label: "Canada"},
		{id: "china", value: "China", label: "China"},
		{id: "czech_republic", value: "Czech Republic", label: "Czech Republic"},
		{id: "colombia", value: "Colombia", label: "Colombia"},
		{id: "egypt", value: "Egypt", label: "Egypt"},
		{id: "france", value: "France", label: "France"},
		{id: "germany", value: "Germany", label: "Germany"},
		{id: "india", value: "India", label: "India"},
		{id: "iran", value: "Iran", label: "Iran"},
		{id: "ireland", value: "Ireland", label: "Ireland"},
		{id: "italy", value: "Italy", label: "Italy"},
		{id: "japan", value: "Japan", label: "Japan"},
		{id: "mexico", value: "Mexico", label: "Mexico"},
		{id: "norway", value: "Norway", label: "Norway"},
		{id: "poland", value: "Poland", label: "Poland"},
		{id: "portugal", value: "Portugal", label: "Portugal"},
		{id: "russia", value: "Russia", label: "Russia"},
		{id: "south_africa", value: "South Africa", label: "South Africa"},
		{id: "spain", value: "Spain", label: "Spain"},
		{id: "sweden", value: "Sweden", label: "Sweden"},
		{id: "switzerland", value: "Switzerland", label: "Switzerland"},
		{id: "turkey", value: "Turkey", label: "Turkey"},
		{id: "united_kingdom", value: "United Kingdom", label: "United Kingdom"},
		{id: "united_states", value: "United States", label: "United States"},
	];
}
