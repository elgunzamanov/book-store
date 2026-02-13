"use client";

import React from "react";
import { UserProvider } from "@/context/UserContext";

export default function UsersLayout({ children }: { children: React.ReactNode }) {
	return <UserProvider>{children}</UserProvider>;
}
