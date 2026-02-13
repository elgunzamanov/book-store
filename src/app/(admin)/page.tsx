import React from "react";
import {
	ArrowRight,
} from "lucide-react";
import Link from "next/link";
import type {Metadata} from "next";
import SignOutButton from "@/features/dashboard/SignOutButton";
import RecentBooks from "@/features/dashboard/RecentBooks";

export const metadata: Metadata = {
	title: "Dashboard | Book Store",
	description: "This is Book Store website."
};

export default function Dashboard() {
	return (
		<div className="min-h-screen bg-white z-1 dark:bg-gray-900 p-4 sm:p-6 lg:p-10 font-outfit text-gray-900 dark:text-white">
			<div className="max-w-7xl mx-auto space-y-8">
				<header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
					<div>
						<h3 className="font-bold leading-tight">
							Welcome back! 👋
						</h3>
						<p className="text-theme-sm text-gray-400 mt-1">
							Here is the general status of your bookstore for today.
						</p>
					</div>
				</header>
				
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					<div className="lg:col-span-2 space-y-6">
						<section className="bg-white/5 rounded-2xl border border-white/10 shadow-theme-sm overflow-hidden">
							<div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
								<h2 className="text-theme-xl font-bold text-white">Recent Additions</h2>
								<Link
									className="text-brand-400 text-theme-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
									href="/books"
								>
									View all <ArrowRight size={16}/>
								</Link>
							</div>
							
							<RecentBooks/>
						</section>
					</div>
					
					<div className="space-y-6">
						<section className="bg-white/5 rounded-2xl border border-white/10 shadow-theme-sm p-6">
							<h3 className="text-theme-sm font-bold text-white mb-5 flex items-center gap-2">
								Quick Links
							</h3>
							<div className="grid grid-cols-1 gap-2">
								<div className="pt-2 mt-2 border-t border-white/5">
									<SignOutButton/>
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
}
