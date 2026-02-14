import React from "react";
import type {Metadata} from "next";
import LayoutClient from "../LayoutClient";

export const metadata: Metadata = {
	title: "Authors | Book Store",
	description: "This is Book Store website."
};

export default function AuthorPage() {
	return <LayoutClient/>
}
