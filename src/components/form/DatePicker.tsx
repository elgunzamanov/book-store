import {useEffect, useRef} from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import Label from "./Label";
import {FiCalendar} from "react-icons/fi";
import Hook = flatpickr.Options.Hook;
import DateOption = flatpickr.Options.DateOption;

type PropsType = {
	id: string;
	mode?: "single" | "multiple" | "range" | "time";
	onChange?: Hook | Hook[];
	defaultDate?: DateOption | DateOption[];
	label?: string;
	placeholder?: string;
	className?: string;
	value?: DateOption | DateOption[];
	required?: boolean;
};

export default function DatePicker(
	{
		id,
		mode,
		onChange,
		label,
		defaultDate,
		placeholder,
		className,
		value,
		required = false
	}: PropsType
) {
	const inputRef = useRef<HTMLInputElement | null>(null);
	const fpRef = useRef<flatpickr.Instance | null>(null);
	
	useEffect(() => {
		if (inputRef.current) {
			fpRef.current = flatpickr(inputRef.current, {
				mode: mode || "single",
				static: true,
				monthSelectorType: "static",
				dateFormat: "Y-m-d", // backend friendly
				defaultDate,
				onChange
			});
		}
		return () => {
			if (fpRef.current) {
				fpRef.current.destroy();
			}
		};
	}, [mode, onChange, id, defaultDate]);
	
	useEffect(() => {
		if (!fpRef.current) return;
		if (value) {
			fpRef.current.setDate(value, false);
		}
	}, [value]);
	
	return (
		<div className={className}>
			{label && <Label htmlFor={id}>{label}</Label>}
			<div className="relative">
				<input
					id={id}
					ref={inputRef}
					placeholder={placeholder}
					className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30  bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700  dark:focus:border-brand-800"
					readOnly
					required={required}
				/>
				<span
					className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
          <FiCalendar className="size-6"/>
        </span>
			</div>
		</div>
	);
}
