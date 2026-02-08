export interface Response {
	totalPages: number;
	totalElements: number;
}

export interface Image {
	id: number;
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface ImageResponse extends Response {
	images: Image[];
}
