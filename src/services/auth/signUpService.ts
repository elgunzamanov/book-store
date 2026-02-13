import axios from "axios";
import {SignUp} from "@/models/auth/signUp";

export async function signUpUser(payload: SignUp) {
	return axios.post(`/api/auth/signup`, payload, {
		withCredentials: true,
		headers: {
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
