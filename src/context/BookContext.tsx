"use client";

import {Book} from "@/models/book/book";
import React, {createContext, useContext, useState} from "react";

interface BookContextType {
	selectedBook: Book | null;
	setSelectedBook: (book: Book | null) => void;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export function BookProvider({children}: { children: React.ReactNode }) {
	const [selectedBook, setSelectedBook] = useState<Book | null>(null);
	
	return (
		<BookContext.Provider value={{selectedBook, setSelectedBook}}>
			{children}
		</BookContext.Provider>
	);
}

export function useBookContext() {
	const context = useContext(BookContext);
	if (!context) {
		throw new Error("useBookContext must be used inside BookProvider");
	}
	return context;
}
