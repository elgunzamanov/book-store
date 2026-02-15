export const dynamic = "force-dynamic";

import SignInForm from "@/features/auth/signin/SignInForm";
import {Metadata} from "next";

export const metadata: Metadata = {
	title: "SignIn Page | Book Store",
	description: "This is SignIn Page of Book Store."
};

export default function SignIn() {
	return <SignInForm/>;
}
