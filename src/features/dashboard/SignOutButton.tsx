"use client";

import {useRouter} from "next/navigation";
import {LogOut} from "lucide-react";
import {signOut} from "@/services/auth/signInService";

export default function SignOutButton() {
	const router = useRouter();
	
	const handleSignOut = async () => {
		await signOut();
		router.push("/signin");
		router.refresh();
	};
	
	return (
		<button
			onClick={handleSignOut}
			className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-theme-sm font-medium text-error-400 hover:bg-error-500/10 transition-all group"
		>
			<LogOut size={18}/>
			Signout
		</button>
	);
}
