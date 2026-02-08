import axios from "axios";
import {Image, ImageResponse} from "@/models/common";
import {triggerCsrfToken} from "../security/authService";
import {getAuthTokens} from "@/lib/tokens/client";

export async function getAllNewImages(): Promise<Image[]> {
	const {accessToken} = await getAuthTokens();
	return axios.get(`/api/admin/images`, {
		headers: {
			Authorization: accessToken
		}
	}).then(res => res.data);
}

export async function getNewImages(currentPage: number, pageSize: number): Promise<ImageResponse> {
	const {accessToken} = await getAuthTokens();
	return axios.get(`/api/admin/images/page/${currentPage}`, {
		params: {pageSize},
		headers: {
			Authorization: accessToken
		}
	}).then(res => res.data);
}

export async function createImage(payload: FormData) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.post(`/api/admin/images`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "multipart/form-data"
		}
	}).then(res => res.data);
}

export async function updateImage(id: number, payload: FormData) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.put(`/api/admin/images/${id}`, payload, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "multipart/form-data"
		}
	}).then(res => res.data);
}

export async function deleteImage(id: number | null) {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.delete(`/api/admin/images/${id}`, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data);
}
