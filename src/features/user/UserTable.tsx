"use client";

import React from "react";
import {Table, TableBody, TableCell, TableHeader, TableRow} from "@/components/ui/table";
import Pagination from "@/components/tables/Pagination";
import TablePageSizeSelector from "@/components/form/TablePageSizeSelector";
import SearchBar from "@/components/form/SearchBar";
import Badge from "@/components/ui/badge/Badge";
import UserUpdateModal from "@/features/user/UserUpdateModal";
import UserDeleteModal from "@/features/user/UserDeleteModal";
import {getUsers} from "@/services/user/userService";
import {usePaginatedTable} from "@/hooks/usePaginatedTable";
import {useUserContext} from "@/context/UserContext";
import {useRouter} from "next/navigation";
import { Role } from "@/models/user/role";

const UserTable = () => {
	const {
		data,
		currentPage,
		pageSize,
		searchValue,
		setSearchValue,
		fetchData,
		handlePageChange,
		handlePageSizeChange,
		handleTableRefresh,
	} = usePaginatedTable(getUsers);
	
	const start = data?.totalElements ? (currentPage - 1) * pageSize + 1 : 0;
	const end = Math.min(currentPage * pageSize, data?.totalElements ?? 0);
	
	const {setSelectedUser} = useUserContext();
	const router = useRouter();
	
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
							onSearch={() => fetchData(1, pageSize, searchValue)}
							className="mr-2"
						/>
					</div>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<Table>
						<TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
							<TableRow>
								{["First Name", "Last Name", "Email", "Verified", "Enabled", "Roles", "Actions"].map((header) => (
									<TableCell
										key={header}
										isHeader
										className="px-5 py-3 font-bold text-gray-500 text-center text-theme-lg dark:text-gray-400"
									>
										{header}
									</TableCell>
								))}
							</TableRow>
						</TableHeader>
						
						<TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
							{data?.content?.map((user) => (
								<TableRow key={user.id} className="divide-x divide-gray-200 dark:divide-white/[0.05]">
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{user.firstName}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{user.lastName}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										<button
											onClick={() => {
												setSelectedUser(user);
												router.push(`/users/${user.id}`);
											}}
											className="text-blue-500 hover:underline"
										>
											{user.email}
										</button>
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											user.isVerified
												? <Badge color="success">Yes</Badge>
												: <Badge color="error">No</Badge>
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											user.isEnabled
												? <Badge color="success">Yes</Badge>
												: <Badge color="error">No</Badge>
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											(user.roles?.length ?? 0) > 0
												? user.roles.map((role: Role) => (
													<div key={role.id} className="m-1">
														<Badge color="info">{role.name}</Badge>
													</div>
												))
												: "No Role"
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
};

export default UserTable;
