import { cookies } from "next/headers";
import { ACCESS_TOKEN } from "@/lib/configs/constant";
import { getRoleFromAccessToken } from "@/lib/auth/auth";
import AdminLayoutClient from "./LayoutClient";
import React from "react";

export default async function AdminLayout({children,}: {
	children: React.ReactNode;
}) {
	const cookieStore = await cookies();
	const token = cookieStore.get(ACCESS_TOKEN)?.value;
	const role = getRoleFromAccessToken(token);
	
	return <AdminLayoutClient role={role}>
		{children}
	</AdminLayoutClient>;
}
