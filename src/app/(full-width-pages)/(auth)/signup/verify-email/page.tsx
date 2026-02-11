import {Metadata} from "next";
import EmailVerification from "@/features/auth/signup/EmailVerification";

export const metadata: Metadata = {
	title: "Email Verification Page | Book Store",
	description: "This is Email Verification Page of Book Store."
};

export default function VerifyEmail() {
	return <EmailVerification/>;
}
