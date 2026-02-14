import React from "react";
import type {Metadata} from "next";
import LayoutClient from "../LayoutClient";

export const metadata: Metadata = {
	title: "Books | Book Store",
	description: "This is Book Store website."
};

export default function BookPage() {
	return <LayoutClient/>
}
