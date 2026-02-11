"use client";

import React, {useEffect, useState} from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHeader,
	TableRow
} from "@/components/ui/table";

import Pagination from "@/components/tables/Pagination";
import TablePageSizeSelector from "@/components/form/TablePageSizeSelector";
import {getUsers} from "@/services/user/userService";
import SearchBar from "@/components/form/SearchBar";
import {User, UserResponse} from "@/models/user/user";
import Badge from "@/components/ui/badge/Badge";
import UserUpdateModal from "@/features/user/UserUpdateModal";
import UserDeleteModal from "@/features/user/UserDeleteModal";

const UserTable = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const [pageSize, setPageSize] = useState(5);
	const [data, setData] = useState<UserResponse>();
	const start = (data?.totalElements ?? 0) ? (currentPage - 1) * pageSize + 1 : 0;
	const end = Math.min(currentPage * pageSize, data?.totalElements ?? 0);
	const [searchValue, setSearchValue] = useState("");
	
	const fetchData = async (
		page = currentPage,
		size = pageSize,
		search = searchValue
	) => {
		const response = await getUsers(page, size, search);
		setData(response);
	};
	
	const handlePageChange = (page: number) => {
		setCurrentPage(page);
	};
	
	const handlePageSizeChange = (newPageSize: number) => {
		setPageSize(newPageSize);
		setCurrentPage(1);
	};
	
	useEffect(() => {
		fetchData(currentPage, pageSize).then();
	}, [currentPage, pageSize]);
	
	const handleTableRefresh = async () => {
		const currentCount = data?.content?.length ?? 0;
		const isOnlyItem = currentCount === 1;
		const isNotFirstPage = currentPage > 1;

		if (isOnlyItem && isNotFirstPage) {
			const prevPage = currentPage - 1;
			await fetchData(prevPage, pageSize);
			setCurrentPage(prevPage);
		} else {
			await fetchData(currentPage, pageSize);
			setCurrentPage(currentPage);
		}
	};
	
	return (
		<div
			className="w-[90vw] sm:w-fit overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
			<div className="max-w-full overflow-x-auto">
				<div className="min-w-auto">
					<div className="flex items-center justify-between">
						<TablePageSizeSelector pageSize={pageSize} onChange={handlePageSizeChange}/>
						
						<SearchBar
							placeholder="Search by email"
							value={searchValue}
							onChange={setSearchValue}
							onSearch={() => {
								fetchData(1, pageSize, searchValue).then();
								setCurrentPage(1);
							}}
							className={"mr-2"}
						/>
					</div>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<Table>
						<TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
							<TableRow>
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									First Name
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Last Name
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Email
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Verified
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Enabled
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Roles
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
								>
									Actions
								</TableCell>
							</TableRow>
						</TableHeader>
						
						<TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
							{data?.content?.map((user: User) => (
								<TableRow key={user.id} className="divide-x divide-gray-200 dark:divide-white/[0.05]">
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400 sm:px-5">
										{user.firstName}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center text-theme-md dark:text-gray-400">
										{user.lastName}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center text-theme-md dark:text-gray-400">
										{user.email}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center text-theme-md dark:text-gray-400">
										{user.isVerified
											? <Badge color="success">Yes</Badge>
											: <Badge color="error">No</Badge>
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center text-theme-md dark:text-gray-400">
										{user.isEnabled
											? <Badge color="success">Yes</Badge>
											: <Badge color="error">No</Badge>
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center text-theme-md dark:text-gray-400">
										{(user?.roles?.length ?? 0) > 0
											? user.roles.map((role, idx) => (
												<div key={idx} className="m-1">
													<Badge color="info">
														{role.name}
													</Badge>
												</div>
											))
											: 'No Role'
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
										<UserUpdateModal
											formFieldId="user_update"
											user={user}
											onChange={handleTableRefresh}
										/>
										
										<UserDeleteModal
											user={user}
											onChange={handleTableRefresh}
										/>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<div className="flex justify-between">
						<div className="px-4 py-6 text-gray-500 text-center dark:text-gray-400">
							Showing {start} to {end} of {data?.totalElements ?? 0} entries
						</div>
						
						<div className="p-4 border-b border-gray-100 dark:border-white/[0.05]">
							<Pagination
								onPageChange={handlePageChange}
								currentPage={currentPage}
								totalPages={data?.totalPages ?? 0}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default UserTable;
