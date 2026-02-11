import {Response} from "@/models/common/response";

export interface Author {
	id: number;
	firstName: string;
	lastName: string;
	bio: string;
	dateOfBirth: string;
	dateOfDeath: string | null;
	nationality: string;
}

export interface AuthorResponse extends Response {
	content: Author[];
}

export interface AuthorPayload {
	firstName: string;
	lastName: string;
	bio: string;
	dateOfBirth?: string;
	dateOfDeath?: string | null;
	nationality: string;
}

export interface AuthorSummary {
	id: number;
	firstName: string;
	lastName: string;
}
