export type Role = "ADMIN" | "PUBLISHER" | "USER";
export type Method = "GET" | "POST" | "PUT" | "DELETE";

export const routePermissions: Record<
	string,
	Partial<Record<Method, Role[]>>
> = {
	"/users": {
		GET: ["ADMIN"],
		POST: ["ADMIN"],
		PUT: ["ADMIN"],
		DELETE: ["ADMIN"]
	},
	"/authors": {
		GET: ["ADMIN"],
		POST: ["ADMIN"],
		PUT: ["ADMIN"],
		DELETE: ["ADMIN"]
	},
	"/books": {
		GET: ["ADMIN", "PUBLISHER", "USER"],
		POST: ["ADMIN", "PUBLISHER"],
		PUT: ["ADMIN", "PUBLISHER"],
		DELETE: ["ADMIN", "PUBLISHER"],
	}
};

export function hasPermission(
	role: Role,
	pathname: string,
	method: Method
): boolean {
	const segments = pathname.split("/").filter(Boolean);
	const baseRoute = segments.length ? `/${segments[0]}` : "/";
	const permissions = routePermissions[baseRoute];
	if (!permissions) return true;
	
	const allowedRoles = permissions[method];
	return allowedRoles?.includes(role) ?? false;
}
