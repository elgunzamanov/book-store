import axios from "axios";
import {User, UserPayload, UserResponse} from "@/models/user";
import {getAuthTokens} from "@/lib/tokens/client";
import {triggerCsrfToken} from "../security/authService";

export async function addUser(payload: User) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.post(`/api/users`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function getUsers(
	currentPage: number,
	pageSize: number,
	search?: string | null,
): Promise<UserResponse> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.get(`/api/users/page/${currentPage}`, {
		params: {pageSize, search},
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data.data);
}

export async function updateUser(id: number, payload: UserPayload) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.put(`/api/users/${id}`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function deleteUser(id: number) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.delete(`/api/users/${id}`, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
		}
	}).then(res => res.data);
}
