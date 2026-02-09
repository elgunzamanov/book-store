interface Currency {
	id: string;
	value: string;
	label: string;
}

export default function getCurrencies(): Currency[] {
	return [
		{id: "aud", value: "AUD", label: "Australian Dollar"},
		{id: "azn", value: "AZN", label: "Azerbaijani Manat"},
		{id: "cad", value: "CAD", label: "Canadian Dollar"},
		{id: "chf", value: "CHF", label: "Swiss Franc"},
		{id: "cny", value: "CNY", label: "Chinese Yuan"},
		{id: "eur", value: "EUR", label: "Euro"},
		{id: "gbp", value: "GBP", label: "British Pound"},
		{id: "hkd", value: "HKD", label: "Hong Kong Dollar"},
		{id: "inr", value: "INR", label: "Indian Rupee"},
		{id: "jpy", value: "JPY", label: "Japanese Yen"},
		{id: "krw", value: "KRW", label: "South Korean Won"},
		{id: "mxn", value: "MXN", label: "Mexican Peso"},
		{id: "nzd", value: "NZD", label: "New Zealand Dollar"},
		{id: "nok", value: "NOK", label: "Norwegian Krone"},
		{id: "rub", value: "RUB", label: "Russian Ruble"},
		{id: "sek", value: "SEK", label: "Swedish Krona"},
		{id: "sgd", value: "SGD", label: "Singapore Dollar"},
		{id: "try", value: "TRY", label: "Turkish Lira"},
		{id: "usd", value: "USD", label: "US Dollar"},
		{id: "zar", value: "ZAR", label: "South African Rand"},
	];
}
