import axios from "axios";
import {getAuthTokens} from "@/lib/tokens/client";
import {triggerCsrfToken} from "./common";
import {SignUp} from "@/models/security/signUp";

export async function signUpUser(payload: SignUp) {
	await triggerCsrfToken();
	const {csrfToken} = await getAuthTokens();
	
	return axios.post(`/api/auth/signup`, payload, {
		withCredentials: true,
		headers: {
			"X-XSRF-TOKEN": csrfToken,
			"Content-Type": "application/json"
		}
	}).then(res => res.data);
}

export async function verifyEmail(token: string): Promise<void> {
	await axios.put(
		`/api/auth/signup/verify-email`,
		null,
		{
			params: {token},
			withCredentials: true,
		}
	);
}

export async function deleteAccount(): Promise<void> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	
	return axios.delete(`/api/auth/delete-account`, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
		}
	}).then(res => res.data);
}
