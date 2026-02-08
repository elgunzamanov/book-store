import type {Metadata} from "next";
import React from "react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ImageTable from "@/features/settings/images/ImageTable";

export const metadata: Metadata = {
	title: "Settings | Book Store",
	description: "This is Book Store website.",
	icons: {
		icon: "/images/favicon.svg"
	}
};

export default function Settings() {
	return (
		<div>
			<PageBreadcrumb pageTitle="Settings"/>
			<div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-2 py-3 dark:border-gray-800 dark:bg-white/[0.03] xl:px-5 xl:py-6">
				<div className="mx-auto w-full max-w-[90vw] text-white">
					<h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
						New Images
					</h3>
					<ImageTable/>
				</div>
			</div>
		</div>
	);
}
