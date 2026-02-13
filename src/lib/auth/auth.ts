import {jwtDecode} from "jwt-decode";
import {Role} from "./role";

interface JwtPayload {
	authorities?: string;
}

export function getRoleFromAccessToken(token?: string): Role | null {
	if (!token) return null;
	
	const payload = jwtDecode<JwtPayload>(token);
	if (!payload.authorities) return null;
	const roleKey = payload.authorities.replace(/^ROLE_/, "").toUpperCase();
	
	return Role[roleKey as keyof typeof Role] ?? Role.USER;
}
