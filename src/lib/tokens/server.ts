import {cookies} from "next/headers";
import {AuthToken} from "@/models/common/token";
import {ACCESS_TOKEN, CSRF_TOKEN} from "../configs/constant";

export async function getAuthTokens(): Promise<AuthToken> {
	const cookieStore = await cookies();
	return {
		accessToken: cookieStore.get(ACCESS_TOKEN)?.value ?? null,
		csrfToken: cookieStore.get(CSRF_TOKEN)?.value ?? null
	};
}
