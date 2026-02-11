import axios from "axios";
import {getAuthTokens} from "@/lib/tokens/client";
import {triggerCsrfToken} from "@/services/auth/common";
import {BookPayload, BookResponse} from "@/models/book/book";

export async function addBook(payload: BookPayload) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.post(`/api/books`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function getBooks(
	currentPage: number,
	pageSize: number,
	search?: string | null,
): Promise<BookResponse> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.get(`/api/books/page/${currentPage}`, {
		params: {pageSize, search},
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data.data);
}

export async function updateBook(id: number, payload: BookPayload) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.put(`/api/books/${id}`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function deleteBook(id: number) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.delete(`/api/books/${id}`, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
		}
	}).then(res => res.data);
}
