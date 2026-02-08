import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {
	title: "Dashboard | Book Store",
	description: "This is Book Store website.",
	icons: {
		icon: "/images/favicon.svg"
	}
};

export default async function Dashboard() {
	return (
		<div>Hello</div>
	);
}
