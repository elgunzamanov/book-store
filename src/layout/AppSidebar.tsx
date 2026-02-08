"use client";

import React, {useCallback, useEffect, useRef, useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {useSidebar} from "@/context/SidebarContext";
import {
	HiOutlineChevronDown,
	HiOutlinePhoto,
	HiOutlineEllipsisHorizontal
} from "react-icons/hi2";

import {IoSettingsOutline} from "react-icons/io5";
import { FaUsers } from "react-icons/fa";
import {BsPencilSquare} from "react-icons/bs";
import { MdLibraryBooks } from "react-icons/md";

type NavItem = {
	name: string;
	icon: React.ReactNode;
	path?: string;
	subItems?: {
		icon: React.ReactNode,
		name: string;
		path: string;
		new?: boolean
	}[];
};

const navItems: NavItem[] = [
	{
		icon: <FaUsers className="w-6 h-6"/>,
		name: "Users",
		path: "/users"
	},
	{
		icon: <BsPencilSquare className="w-6 h-6"/>,
		name: "Authors",
		path: "/authors"
	},
	{
		icon: <MdLibraryBooks className="w-6 h-6"/>,
		name: "Books",
		path: "/books"
	},
	{
		icon: <IoSettingsOutline className="w-6 h-6"/>,
		name: "Settings",
		subItems: [
			{
				icon: <HiOutlinePhoto className="w-6 h-6"/>,
				name: "New Images",
				path: "/settings/images"
			}
		]
	}
];

const AppSidebar: React.FC = () => {
	const {isExpanded, isMobileOpen} = useSidebar();
	const pathname = usePathname();
	
	const renderMenuItems = (
		navItems: NavItem[],
		menuType: "main"
	) => (
		<ul className="flex flex-col gap-4">
			{navItems.map((nav, index) => (
				<li key={nav.name}>
					{nav.subItems ? (
						<button
							onClick={() => handleSubmenuToggle(index, menuType)}
							className={`menu-item group ${
								openSubmenu?.type === menuType && openSubmenu?.index === index
									? "menu-item-active"
									: "menu-item-inactive"
							} cursor-pointer ${
								!isExpanded
									? "lg:justify-center"
									: "lg:justify-start"
							}`}
						>
                     <span
	                     className={` ${
		                     openSubmenu?.type === menuType && openSubmenu?.index === index
			                     ? "menu-item-icon-active"
			                     : "menu-item-icon-inactive"
	                     }`}
                     >
                       {nav.icon}
                     </span>
							{(isExpanded || isMobileOpen) && (
								<span className={`menu-item-text`}>{nav.name}</span>
							)}
							{(isExpanded || isMobileOpen) && (
								<HiOutlineChevronDown
									className={`ml-auto w-5 h-5 transition-transform duration-200  ${
										openSubmenu?.type === menuType &&
										openSubmenu?.index === index
											? "rotate-180 text-brand-500"
											: ""
									}`}
								/>
							)}
						</button>
					) : (
						nav.path && (
							<Link
								href={nav.path}
								className={`menu-item group ${
									isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
								}`}
							>
                        <span
	                        className={`${
		                        isActive(nav.path)
			                        ? "menu-item-icon-active"
			                        : "menu-item-icon-inactive"
	                        }`}
                        >
                          {nav.icon}
                        </span>
								{(isExpanded || isMobileOpen) &&
									(<span className={`menu-item-text`}>{nav.name}</span>)}
							</Link>
						)
					)}
					{nav.subItems && (isExpanded || isMobileOpen) && (
						<div
							ref={(el) => {
								subMenuRefs.current[`${menuType}-${index}`] = el;
							}}
							className="overflow-hidden transition-all duration-300"
							style={{
								height:
									openSubmenu?.type === menuType && openSubmenu?.index === index
										? `${subMenuHeight[`${menuType}-${index}`]}px`
										: "0px"
							}}
						>
							<ul className="mt-2 space-y-1 ml-9">
								{nav.subItems.map((subItem) => (
									<li key={subItem.name}>
										<Link
											href={subItem.path}
											className={`menu-dropdown-item ${
												isActive(subItem.path)
													? "menu-dropdown-item-active"
													: "menu-dropdown-item-inactive"
											}`}
										>
											<span
												className={`${
													isActive(subItem.path)
														? "menu-item-icon-active"
														: "menu-item-icon-inactive"
												}`}
											>
								            {subItem.icon}
								         </span>
											{subItem.name}
											
											<span className="flex items-center gap-1 ml-auto">
                                    {subItem.new && (
	                                    <span
		                                    className={`ml-auto ${
			                                    isActive(subItem.path)
				                                    ? "menu-dropdown-badge-active"
				                                    : "menu-dropdown-badge-inactive"
		                                    } menu-dropdown-badge `}
	                                    >
                                        new
                                      </span>
                                    )}
                                 </span>
										</Link>
									</li>
								))}
							</ul>
						</div>
					)}
				</li>
			))}
		</ul>
	);
	
	const [openSubmenu, setOpenSubmenu] = useState<{
		type: "main";
		index: number;
	} | null>(null);
	const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
		{}
	);
	const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
	
	const isActive = useCallback((path: string) => path === pathname, [pathname]);
	
	useEffect(() => {
		let submenuMatched = false;
		["main"].forEach((menuType) => {
			navItems.forEach((nav, index) => {
				if (nav.subItems) {
					nav.subItems.forEach((subItem) => {
						if (isActive(subItem.path)) {
							setOpenSubmenu({
								type: menuType as "main",
								index
							});
							submenuMatched = true;
						}
					});
				}
			});
		});
		
		if (!submenuMatched) {
			setOpenSubmenu(null);
		}
	}, [pathname, isActive]);
	
	useEffect(() => {
		if (openSubmenu !== null) {
			const key = `${openSubmenu.type}-${openSubmenu.index}`;
			if (subMenuRefs.current[key]) {
				setSubMenuHeight((prevHeights) => ({
					...prevHeights,
					[key]: subMenuRefs.current[key]?.scrollHeight || 0
				}));
			}
		}
	}, [openSubmenu]);
	
	const handleSubmenuToggle = (index: number, menuType: "main") => {
		setOpenSubmenu((prevOpenSubmenu) => {
			if (
				prevOpenSubmenu &&
				prevOpenSubmenu.type === menuType &&
				prevOpenSubmenu.index === index
			) {
				return null;
			}
			return {type: menuType, index};
		});
	};
	
	return (
		<aside className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200
         ${
			isExpanded || isMobileOpen
				? "w-[290px]"
				: "w-[90px]"
		}
         ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
         lg:translate-x-0`}
		>
			<div
				className={`py-8 flex  ${
					!isExpanded ? "lg:justify-center" : "justify-start"
				}`}
			>
				<Link href="/">
					{isExpanded || isMobileOpen ? (
						<>
							<Image
								className="dark:hidden"
								src="/images/logo/logo.svg"
								alt="Logo"
								width={150}
								height={40}
							/>
							<Image
								className="hidden dark:block"
								src="/images/logo/logo-dark.svg"
								alt="Logo"
								width={150}
								height={40}
							/>
						</>
					) : (
						<Image
							src="/images/logo/logo-icon.svg"
							alt="Logo"
							width={32}
							height={32}
						/>
					)}
				</Link>
			</div>
			<div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
				<nav className="mb-6">
					<div className="flex flex-col gap-4">
						<div>
							<h2
								className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
									!isExpanded
										? "lg:justify-center"
										: "justify-start"
								}`}
							>
								{isExpanded || isMobileOpen ? (
									"Menu"
								) : (
									<HiOutlineEllipsisHorizontal className="w-6 h-6"/>
								)}
							</h2>
							{renderMenuItems(navItems, "main")}
						</div>
					</div>
				</nav>
			</div>
		</aside>
	);
};

export default AppSidebar;
