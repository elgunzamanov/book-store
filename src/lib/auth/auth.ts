import {jwtDecode} from "jwt-decode";
import {Role} from "./role";

interface JwtPayload {
	authorities?: string;
	email?: string;
}

function getClaimFromAccessToken<K extends keyof JwtPayload, T = JwtPayload[K]>(
	token: string | undefined,
	claimKey: K,
	transform?: (value: JwtPayload[K]) => T
): T | null {
	if (!token) return null;
	
	const payload = jwtDecode<JwtPayload>(token);
	const claimValue = payload[claimKey];
	
	if (claimValue == null) return null;
	
	return transform ? transform(claimValue) : (claimValue as T);
}

export function getRoleFromAccessToken(token?: string): Role | null {
	return getClaimFromAccessToken(token, "authorities", (auth) => {
		const roleKey = auth?.replace(/^ROLE_/, "").toUpperCase();
		return Role[roleKey as keyof typeof Role] ?? Role.USER;
	});
}

export function getEmailFromAccessToken(token?: string): string | null {
	return getClaimFromAccessToken(token, "email");
}
