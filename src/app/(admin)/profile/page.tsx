import type {Metadata} from "next";
import React from "react";
import UserInfoCard from "@/features/user-profile/UserInfoCard";
import UserMetaCard from "@/features/user-profile/UserMetaCard";

export const metadata: Metadata = {
	title: "Profile | Book Store",
	description: "This is Book Store website.",
	icons: {
		icon: "/images/favicon.svg"
	}
};

export default function Profile() {
	return (
		<>
			<UserInfoCard/>
			<UserMetaCard/>
		</>
	);
}
