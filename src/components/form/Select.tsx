import React, {useEffect, useState} from "react";

interface Option {
	id: string;
	value: string;
	label: string;
}

interface SelectProps {
	options: Option[];
	placeholder?: string;
	onChange: (option: Option) => void;
	className?: string;
	defaultValue?: string;
	value?: string;
	required?: boolean;
}

const Select: React.FC<SelectProps> = (
	{
		options,
		placeholder = "Select an option",
		onChange,
		className = "",
		defaultValue = "",
		value,
		required = false
	}) => {
	
	const [selectedValue, setSelectedValue] = useState<string>(defaultValue);
	
	useEffect(() => {
		if (value !== undefined) {
			setSelectedValue(value);
		}
	}, [value]);
	
	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const value = e.target.value;
		setSelectedValue(value);
		const selectedOption = options.find(option => option.value === value);
		if (selectedOption) {
			onChange(selectedOption);
		}
	};
	
	return (
		<select
			className={`h-11 w-full appearance-none scrollbar-thin-custom rounded-lg border border-gray-300  px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${
				selectedValue
					? "text-gray-800 dark:text-white/90"
					: "text-gray-400 dark:text-gray-400"
			} ${className}`}
			value={selectedValue}
			onChange={handleChange}
			required={required}
		>
			<option
				value=""
				disabled
				className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
			>
				{placeholder}
			</option>
	
			{options.map((option) => (
				<option
					id={option.id}
					key={option.id}
					value={option.value}
					className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
				>
					{option.label}
				</option>
			))}
		</select>
	);
};

export default Select;
