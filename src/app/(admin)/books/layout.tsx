"use client";

import React from "react";
import {BookProvider} from "@/context/BookContext";

export default function BooksLayout({children}: { children: React.ReactNode }) {
	return <BookProvider>{children}</BookProvider>;
}
