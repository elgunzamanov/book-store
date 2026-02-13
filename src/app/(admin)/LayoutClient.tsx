"use client";

import {useSidebar} from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import Backdrop from "@/layout/Backdrop";
import {Role} from "@/lib/auth/role";
import React from "react";

interface Props {
	children: React.ReactNode;
	role: Role | null;
}

export default function AdminLayoutClient({children, role}: Props) {
	const {isExpanded, isHovered, isMobileOpen} = useSidebar();
	
	const mainContentMargin = isMobileOpen
		? "ml-0"
		: isExpanded || isHovered
			? "lg:ml-[290px]"
			: "lg:ml-[90px]";
	
	return (
		<div className="min-h-screen xl:flex overflow-x-hidden">
			<AppSidebar role={role}/>
			<Backdrop/>
			<div className={`flex-1 transition-all duration-300 ${mainContentMargin}`}>
				<AppHeader/>
				<div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
					{children}
				</div>
			</div>
		</div>
	);
}
