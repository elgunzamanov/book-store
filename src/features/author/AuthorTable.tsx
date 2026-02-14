"use client";

import React from "react";
import {Table, TableBody, TableCell, TableHeader, TableRow} from "@/components/ui/table";
import Pagination from "@/components/tables/Pagination";
import TablePageSizeSelector from "@/components/form/TablePageSizeSelector";
import SearchBar from "@/components/form/SearchBar";
import AuthorAddModal from "@/features/author/AuthorAddModal";
import AuthorUpdateModal from "@/features/author/AuthorUpdateModal";
import AuthorDeleteModal from "./AuthorDeleteModal";
import {getAuthors} from "@/services/book/authorService";
import {usePaginatedTable} from "@/hooks/usePaginatedTable";
import {useRouter} from "next/navigation";
import { useAuthorContext } from "@/context/AuthorContext";

const AuthorTable = () => {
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
	} = usePaginatedTable(getAuthors);
	
	const start = data?.totalElements ? (currentPage - 1) * pageSize + 1 : 0;
	const end = Math.min(currentPage * pageSize, data?.totalElements ?? 0);
	
	const {setSelectedAuthor} = useAuthorContext();
	const router = useRouter();
	
	return (
		<div
			className="w-[90vw] sm:w-fit overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
			<div className="max-w-full overflow-x-auto">
				<div className="min-w-auto">
					<div className="flex items-center justify-between">
						<TablePageSizeSelector pageSize={pageSize} onChange={handlePageSizeChange}/>
						
						<SearchBar
							placeholder="Search by firstname, lastname or both"
							value={searchValue}
							onChange={setSearchValue}
							onSearch={() => {
								fetchData(1, pageSize, searchValue).then();
							}}
						/>
						
						<div className="p-4">
							<AuthorAddModal formFieldId="author_add" onChange={handleTableRefresh}/>
						</div>
					</div>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<Table>
						<TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
							<TableRow>
								{["Full Name", "Date of Birth", "Date of Death", "Nationality", "Actions"]
									.map((header) => (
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
							{data?.content?.map((author) => (
								<TableRow key={author.id} className="divide-x divide-gray-200 dark:divide-white/[0.05]">
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										<button
											onClick={() => {
												setSelectedAuthor(author);
												router.push(`/authors/${author.id}`);
											}}
											className="text-blue-500 hover:underline"
										>
											{author.firstName + ' ' + author.lastName}
										</button>
									</TableCell>

									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{author.dateOfBirth}
									</TableCell>

									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{author.dateOfDeath ?? "Alive"}
									</TableCell>

									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{author.nationality}
									</TableCell>

									<TableCell className="px-5 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
										<AuthorUpdateModal
											formFieldId="author_update"
											author={author}
											onChange={handleTableRefresh}
										/>
										
										<AuthorDeleteModal
											author={author}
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

export default AuthorTable;
