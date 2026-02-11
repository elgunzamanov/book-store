import axios from "axios";
import {getAuthTokens} from "@/lib/tokens/client";
import {triggerCsrfToken} from "@/services/auth/common";
import {SignIn} from "@/models/security/signIn";

export async function signinUser(payload: SignIn) {
	return axios.post(
		`/api/auth/signin`, payload, {
			headers: {'Content-Type': 'application/json'},
			withCredentials: true
		}
	).then(res => res.data);
}

export async function verifyOtp(otp: string) {
	const payload = {otp};
	
	return axios.post(
		`/api/auth/2fa/otp`, payload, {
			headers: {'Content-Type': 'application/json'},
			withCredentials: true
		}
	);
}

export async function signOut(): Promise<void> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();

	return axios.post(`/api/auth/signout`, {}, {
		withCredentials: true,
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken,
		}
	}).then(res => res.data);
}
