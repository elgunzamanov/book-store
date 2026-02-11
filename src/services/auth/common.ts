import axios from "axios";

export async function triggerCsrfToken() {
	return axios.get(`/api/auth/csrf-token`, {
		withCredentials: true
	});
}
