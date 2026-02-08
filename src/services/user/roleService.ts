import axios from "axios";
import {getAuthTokens} from "@/lib/tokens/client";
import {Role} from "@/models/role";
import {triggerCsrfToken} from "@/services/security/authService";

export async function getAllRoles(): Promise<Role[]> {
	await triggerCsrfToken();
	const {accessToken, csrfToken} = await getAuthTokens();
	return axios.get(`/api/users/roles`, {
		headers: {
			Authorization: accessToken,
			"X-XSRF-TOKEN": csrfToken
		}
	}).then(res => res.data.data);
}
