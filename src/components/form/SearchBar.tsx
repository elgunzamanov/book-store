"use client";

import React from "react";
import {Search} from "lucide-react";

interface SearchBarProps {
	placeholder?: string;
	value?: string;
	onChange?: (value: string) => void;
	onSearch?: () => void;
	className?: string;
}

const SearchBar: React.FC<SearchBarProps> = (
	{
		placeholder = "Search...",
		value,
		onChange,
		onSearch,
		className = ""
	}
) => {
	return (
		<div
			className={`flex items-center bg-[#111827] h-12 rounded-md px-3 py-2 w-100 max-w-md border border-gray-700 ${className}`}
		>
			<button
				type="button"
				onClick={onSearch}
				className="p-0 m-0 bg-transparent border-none cursor-pointer"
				tabIndex={0}
				aria-label="Search"
			>
				<Search className="w-5 h-5 text-gray-400"/>
			</button>
			
			<input
				type="text"
				placeholder={placeholder}
				value={value}
				onChange={(e) => onChange?.(e.target.value)}
				onKeyDown={(e) => {
					if (e.key === "Enter") {
						onSearch?.();
					}
				}}
				className="ml-2 bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none w-full"
			/>
		</div>
	);
};

export default SearchBar;
