"use client";

import React, {createContext, useContext, useState} from "react";
import {User} from "@/models/user/user";

interface UserContextType {
	selectedUser: User | null;
	setSelectedUser: (user: User | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({children}: { children: React.ReactNode }) {
	const [selectedUser, setSelectedUser] = useState<User | null>(null);
	
	return (
		<UserContext.Provider value={{selectedUser, setSelectedUser}}>
			{children}
		</UserContext.Provider>
	);
}

export function useUserContext() {
	const context = useContext(UserContext);
	if (!context) {
		throw new Error("useUserContext must be used inside UserProvider");
	}
	return context;
}
