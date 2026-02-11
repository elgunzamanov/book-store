import {Response} from "@/models/common/response";
import {Author} from "@/models/book/author";

export interface Book {
	id: number;
	title: string;
	subtitle?: string | null;
	description: string;
	languageCode: string;
	publicationDate: Date | undefined;
	edition: number;
	isbn: string;
	publisher: string;
	price: number;
	currency: string;
	stockQuantity: number;
	pageCount: number;
	coverImageUrl?: string | null;
	authors: Author[]
}

export interface BookResponse extends Response {
	content: Book[];
}

export interface BookPayload {
	title: string;
	subtitle?: string | null;
	description: string;
	languageCode: string;
	publicationDate: Date | undefined;
	edition: number;
	isbn?: string;
	price: number;
	currency: string;
	stockQuantity: number;
	pageCount: number;
	coverImageUrl?: string | null;
	authorIds: number[];
}
