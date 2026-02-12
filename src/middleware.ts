import type {NextRequest} from "next/server";
import {NextResponse} from "next/server";
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN, CSRF_TOKEN, PRE_AUTH_TOKEN} from "@/lib/configs/constant";
import {hasPermission, Method, Role} from "@/lib/permissions";

const allowedPublicRoutes = ["/signin", "/signup", "/signin/2fa"];

export function middleware(request: NextRequest) {
	const pathname = request.nextUrl.pathname;
	
	const preAuthToken =
		request.cookies.get(PRE_AUTH_TOKEN)?.value ?? null;
	const accessToken =
		request.cookies.get(ACCESS_TOKEN)?.value ?? null;
	
	if (accessToken) {
		if (isExpired(accessToken)) {
			return clearAccessTokenCookie(
				redirectToSignin(request)
			);
		}
		
		const role = getRoleFromToken(accessToken);
		if (!role) {
			return clearAccessTokenCookie(
				redirectToSignin(request)
			);
		}
		
		if (
			allowedPublicRoutes.some(route =>
				pathname.startsWith(route)
			)
		) {
			return NextResponse.redirect(
				new URL("/", request.url)
			);
		}
		
		if (!hasPermission(role, pathname, request.method as Method)) {
			return NextResponse.redirect(
				new URL("/403", request.url)
			);
		}
		
		if (preAuthToken) {
			const res = NextResponse.next();
			res.cookies.set(PRE_AUTH_TOKEN, "", {path: "/", maxAge: 0});
			return res;
		}
		
		return NextResponse.next();
	}
	
	if (preAuthToken && !accessToken) {
		if (isExpired(preAuthToken)) {
			return clearPreAuthTokenCookie(
				redirectToSignin(request)
			);
		}
		
		if (!pathname.startsWith("/signin/2fa")) {
			return redirectToOtpVerification(request);
		}
		
		return NextResponse.next();
	}
	
	if (!accessToken && !preAuthToken) {
		if (
			allowedPublicRoutes.some(route =>
				pathname.startsWith(route)
			)
		) {
			return NextResponse.next();
		}
		
		return redirectToSignin(request);
	}
	
	return NextResponse.next();
}

function isExpired(token: string): boolean {
	try {
		const decoded = jwt.decode(token) as { exp?: number } | null;
		return !decoded?.exp || Date.now() >= decoded.exp * 1000;
	} catch {
		return true;
	}
}

function getRoleFromToken(token: string): Role | null {
	try {
		const decoded = jwt.decode(token) as { authorities?: string } | null;
		if (!decoded?.authorities) return null;
		
		return decoded.authorities.replace("ROLE_", "") as Role;
	} catch {
		return null;
	}
}

function clearPreAuthTokenCookie(res: NextResponse) {
	res.cookies.set(PRE_AUTH_TOKEN, "", {path: "/", maxAge: 0});
	res.cookies.set(CSRF_TOKEN, "", {path: "/", maxAge: 0});
	return res;
}

function clearAccessTokenCookie(res: NextResponse) {
	res.cookies.set(ACCESS_TOKEN, "", {path: "/", maxAge: 0});
	res.cookies.set(CSRF_TOKEN, "", {path: "/", maxAge: 0});
	return res;
}

function redirectToSignin(request: NextRequest) {
	return NextResponse.redirect(
		new URL("/signin", request.url)
	);
}

function redirectToOtpVerification(request: NextRequest) {
	return NextResponse.redirect(
		new URL("/signin/2fa", request.url)
	);
}

export const config = {
	matcher: [
		"/((?!api|_next/|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|json|txt|xml|js|css|woff|woff2|ttf|map)$).*)"
	]
};
