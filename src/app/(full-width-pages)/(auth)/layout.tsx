import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";
import {ThemeProvider} from "@/context/ThemeContext";
import React from "react";
import Image from "next/image";

export default function AuthLayout({children}: { children: React.ReactNode; }) {
	return (
		<div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
			<ThemeProvider>
				<div className="relative flex lg:flex-row w-full h-screen justify-center flex-col  dark:bg-gray-900 sm:p-0">
					{children}
					<div className="lg:w-1/2 w-full h-full bg-brand-950 dark:bg-white/5 lg:grid items-center hidden">
						<div className="relative items-center justify-center  flex z-1">
							<div className="flex flex-col items-center max-w-lg">
								<div className="flex flex-col items-center max-w-lg text-center px-4">
									<h1 className="text-4xl font-extrabold text-white dark:text-gray-100 mb-4">
										Welcome to Book Store
									</h1>
									
									<p className="text-lg text-white/80 dark:text-gray-300 mb-6">
										Discover, read, and explore your next favorite book
									</p>
									
									<div className="relative w-full max-w-4xl aspect-[5/3] overflow-hidden">
										<Image
											src="/images/book-store.png"
											alt="Book Store"
											fill
											priority
											sizes="(max-width: 1024px) 100vw, 1024px"
											className="object-cover rounded-2xl border border-gray-600 shadow-xl"
										/>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="fixed bottom-6 right-6 z-50 hidden sm:block">
						<ThemeTogglerTwo/>
					</div>
				</div>
			</ThemeProvider>
		</div>
	);
}
