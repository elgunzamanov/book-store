import type {Metadata} from "next";
import React from "react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import BookTable from "@/features/book/BookTable";
import {cookies} from "next/headers";
import {ACCESS_TOKEN} from "@/lib/configs/constant";
import {getRoleFromAccessToken} from "@/lib/auth/auth";

export const metadata: Metadata = {
	title: "Books | Book Store",
	description: "This is Book Store website.",
	icons: {
		icon: "/images/favicon.svg"
	}
};

export default async function Books() {
	const cookieStore = await cookies();
	const token = cookieStore.get(ACCESS_TOKEN)?.value;
	const role = getRoleFromAccessToken(token);
	
	return (
		<div>
			<PageBreadcrumb pageTitle="Books"/>
			<div
				className="min-h-screen rounded-2xl border border-gray-200 bg-white px-2 py-3 dark:border-gray-800 dark:bg-white/[0.03] xl:px-5 xl:py-6">
				<div className="mx-auto w-full max-w-[90vw] text-white">
					<h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
						Books
					</h3>
					<BookTable role={role}/>
				</div>
			</div>
		</div>
	);
}
