export const dynamic = "force-dynamic";

import TwoFactorAuthenticationForm from "@/features/auth/signin/TwoFactorAuthenticationForm";
import {Metadata} from "next";

export const metadata: Metadata = {
	title: "Two Factor Authentication Page | Book Store",
	description: "This is Two Factor Authentication Page of Book Store."
};

export default function TwoFactorAuthentication() {
	return <TwoFactorAuthenticationForm/>;
}
