"use client";

import {Author} from "@/models/book/author";
import React, {createContext, useContext, useState} from "react";

interface AuthorContextType {
	selectedAuthor: Author | null;
	setSelectedAuthor: (author: Author | null) => void;
}

const AuthorContext = createContext<AuthorContextType | undefined>(undefined);

export function AuthorProvider({children}: { children: React.ReactNode }) {
	const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
	
	return (
		<AuthorContext.Provider value={{selectedAuthor, setSelectedAuthor}}>
			{children}
		</AuthorContext.Provider>
	);
}

export function useAuthorContext() {
	const context = useContext(AuthorContext);
	if (!context) {
		throw new Error("useAuthorContext must be used inside AuthorProvider");
	}
	return context;
}
