interface LanguageCode {
	id: string;
	value: string;
	label: string;
}

export default function getLanguageCodes(): LanguageCode[] {
	return [
		{id: "argentina", value: "es", label: "es"},
		{id: "austria", value: "de", label: "de"},
		{id: "azerbaijan", value: "az", label: "az"},
		{id: "canada", value: "en", label: "en"},
		{id: "china", value: "zh", label: "zh"},
		{id: "czech_republic", value: "cs", label: "cs"},
		{id: "colombia", value: "es", label: "es"},
		{id: "egypt", value: "ar", label: "ar"},
		{id: "france", value: "fr", label: "fr"},
		{id: "germany", value: "de", label: "de"},
		{id: "india", value: "hi", label: "hi"},
		{id: "iran", value: "fa", label: "fa"},
		{id: "ireland", value: "en", label: "en"},
		{id: "italy", value: "it", label: "it"},
		{id: "japan", value: "ja", label: "ja"},
		{id: "mexico", value: "es", label: "es"},
		{id: "norway", value: "no", label: "no"},
		{id: "poland", value: "pl", label: "pl"},
		{id: "portugal", value: "pt", label: "pt"},
		{id: "russia", value: "ru", label: "ru"},
		{id: "south_africa", value: "en", label: "en"},
		{id: "spain", value: "es", label: "es"},
		{id: "sweden", value: "sv", label: "sv"},
		{id: "switzerland", value: "de", label: "de"},
		{id: "turkey", value: "tr", label: "tr"},
		{id: "united_kingdom", value: "en", label: "en"},
		{id: "united_states", value: "en", label: "en"},
	];
}
