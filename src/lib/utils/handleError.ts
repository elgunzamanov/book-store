import {StatusToast} from "@/components/common/StatusToast";
import {HttpStatusCode} from "axios";

export function handleError(
	setStatusFn: (status: { message: string, code: number }) => void,
	message: string,
	code: number = HttpStatusCode.InternalServerError
) {
	setStatusFn({message, code});
	StatusToast({
		title: 'Error',
		message,
		variant: 'error',
		isHtml: true
	});
}
