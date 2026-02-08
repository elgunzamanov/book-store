import SignInForm from "@/features/auth/SignInForm";
import {Metadata} from "next";

export const metadata: Metadata = {
	title: "SignIn Page | Book Store",
	description: "This is Signin Page of Book Store."
};

export default function SignIn() {
	return <SignInForm/>;
}
