import React, {ReactNode} from "react";

interface ButtonProps {
	children: ReactNode;
	size?: "auth" | "sm" | "md";
	variant: "primary" | "secondary" | "success" | "danger" | "info" | "warning";
	startIcon?: ReactNode;
	endIcon?: ReactNode;
	onClick?: () => void;
	disabled?: boolean;
	className?: string;
	type: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = (
	{
		children, size = "md", variant, startIcon, endIcon,
		onClick, className = "", disabled = false, type
	}
) => {
	const sizeClasses = {
		auth: "py-2 text-[1rem]",
		sm: "px-1 py-3 text-lg",
		md: "px-4 py-3 text-lg",
	};
	
	const variantClasses = {
		primary: `
			text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`,
		secondary: `
			text-white bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`,
		success: `
			text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`,
		danger: `
			text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`,
		info: `
			text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`,
		warning: `
			text-gray-900 bg-gradient-to-r from-lime-200 via-lime-400 to-lime-500 hover:bg-gradient-to-br
			focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-800 font-medium
			rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
		`
	};
	
	return (
		<button
			type={type}
			className={`inline-flex items-center justify-center font-medium gap-2 rounded-lg transition ${className} ${
				sizeClasses[size]
			} ${variantClasses[variant]} ${
				disabled ? "cursor-not-allowed opacity-50" : ""
			}`}
			onClick={onClick}
			disabled={disabled}
		>
			{startIcon && <span className="flex items-center">{startIcon}</span>}
			{children}
			{endIcon && <span className="flex items-center">{endIcon}</span>}
		</button>
	);
};

export default Button;
