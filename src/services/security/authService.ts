import axios from "axios";
import {getAuthTokens} from "@/lib/tokens/client";

export async function signinUser(username: string, password: string, keepMeSignedIn: boolean) {
	const payload = {username, password, keepMeSignedIn};
	return axios.post(
		`/api/public/auth/signin`, payload, {
			headers: {'Content-Type': 'application/json'},
			withCredentials: true
		}
	).then(res => res.data);
}

export async function verifyOtp(otp: string) {
	const payload = {otp};
	return axios.post(
		`/api/public/auth/2fa/otp`, payload, {
			headers: {'Content-Type': 'application/json'},
			withCredentials: true
		}
	);
}

export async function triggerCsrfToken() {
	return axios.get(`/api/public/auth/csrf-token`, {
		withCredentials: true
	});
}

export async function signOut(): Promise<void> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	
	try {
		await axios.post(`/api/auth/signout`, {}, {
			withCredentials: true,
			headers: {
				Authorization: accessToken,
				"X-XSRF-TOKEN": csrfToken,
			}
		});
	} catch (err) {
		console.error("Error during sign out:", err);
	}
}
