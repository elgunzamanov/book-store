import {AuthToken} from "@/models/token";

export async function getAuthTokens(): Promise<AuthToken> {
	return await fetch("/api/auth/token").then(res => res.json());
}
