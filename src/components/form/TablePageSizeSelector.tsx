export default function TablePageSizeSelector({pageSize, onChange}: {
	pageSize: number;
	onChange: (value: number) => void
}) {
	return (
		<div className="flex items-center space-x-2 px-4 py-6 text-gray-500 text-start dark:text-gray-400">
			<span>Show</span>
			<div className="relative">
				<select
					value={pageSize}
					onChange={(e) => onChange(Number(e.target.value))}
					className="appearance-none bg-gray-800 dark:bg-gray-900 text-white text-sm rounded-md px-3 pr-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					<option value="5">5</option>
					<option value="10">10</option>
					<option value="15">15</option>
				</select>
				<div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
					<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2"
					     viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
					</svg>
				</div>
			</div>
			<span>entries</span>
		</div>
	);
}
