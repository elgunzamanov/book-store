import {toast} from "sonner";
import Alert from "@/components/ui/alert/Alert";
import React from "react";

type ToastVariant = "success" | "error" | "warning" | "info";

interface StatusToastProps {
	title: string;
	message: React.ReactNode;
	variant?: ToastVariant;
	isHtml?: boolean;
	showLink?: boolean;
	linkHref?: string;
	linkText?: string;
}

export const StatusToast = (
	{
		title,
		message,
		variant = "info",
		isHtml = false,
		showLink = false,
		linkHref,
		linkText
	}: StatusToastProps
) => {
	toast.custom(() => (
		<Alert
			variant={variant}
			title={title}
			message={
				isHtml && typeof message === "string" ? (
					<span dangerouslySetInnerHTML={{__html: message}}/>
				) : (
					message
				)
			}
			showLink={showLink}
			linkHref={linkHref}
			linkText={linkText}
		/>
	));
};
