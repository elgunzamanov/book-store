import SignUpForm from "@/features/auth/signup/SignUpForm";
import {Metadata} from "next";

export const metadata: Metadata = {
	title: "SignUp Page | Book Store",
	description: "This is SignUp Page of Book Store."
};

export default function SignUp() {
	return <SignUpForm/>;
}
