import axios from "axios";
import {AuthorPayload, AuthorSummary} from "@/models/book/author";
import {getAuthTokens} from "@/lib/tokens/client";
import {triggerCsrfToken} from "@/services/auth/common";
import {AuthorResponse} from "@/models/book/author";

export async function addAuthor(payload: AuthorPayload) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.post(`/api/books/authors`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function getAuthors(
	currentPage: number,
	pageSize: number,
	search?: string | null,
): Promise<AuthorResponse> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.get(`/api/books/authors/page/${currentPage}`, {
		params: {pageSize, search},
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data.data);
}

export async function getAllAuthors(): Promise<AuthorSummary[]> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.get(`/api/books/authors`, {
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data.data);
}

export async function updateAuthor(id: number, payload: AuthorPayload) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.put(`/api/books/authors/${id}`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function deleteAuthor(id: number) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.delete(`/api/books/authors/${id}`, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
		}
	}).then(res => res.data);
}
