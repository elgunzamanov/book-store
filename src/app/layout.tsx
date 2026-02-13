import {Nunito} from 'next/font/google';
import './globals.css';

import {SidebarProvider} from '@/context/SidebarContext';
import {ThemeProvider} from '@/context/ThemeContext';
import React from "react";
import {Toaster} from "@/components/ui/sonner";

const outfit = Nunito({
	subsets: ["latin"],
});

export default async function RootLayout(
	{children}: Readonly<{ children: React.ReactNode; }>
) {
	return (
		<html lang="en">
		<body className={`${outfit.className} dark:bg-gray-900`}>
		<ThemeProvider>
			<SidebarProvider>
				{children}
			</SidebarProvider>
		</ThemeProvider>
		<Toaster
			position="top-center"
			toastOptions={{
				duration: 5000,
			}}
		/>
		</body>
		</html>
	);
}
