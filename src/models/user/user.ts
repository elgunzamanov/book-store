import {Role} from "@/models/user/role";
import {Response} from "@/models/common/response";

export interface User {
	id: number;
	firstName: string;
	lastName: string;
	email: string;
	isVerified: boolean;
	isEnabled: boolean;
	roles: Role[]
}

export interface UserResponse extends Response {
	content: User[];
}

export interface UserPayload {
	firstName: string;
	lastName: string;
	email: string;
	isEnabled: boolean;
	roles: Role[];
}
