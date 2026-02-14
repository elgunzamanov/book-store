"use client";

import React from "react";
import {AuthorProvider} from "@/context/AuthorContext";

export default function AuthorsLayout({children}: { children: React.ReactNode }) {
	return <AuthorProvider>{children}</AuthorProvider>;
}
