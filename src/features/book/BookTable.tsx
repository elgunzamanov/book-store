"use client";

import React from "react";
import {Table, TableBody, TableCell, TableHeader, TableRow} from "@/components/ui/table";
import Pagination from "@/components/tables/Pagination";
import TablePageSizeSelector from "@/components/form/TablePageSizeSelector";
import SearchBar from "@/components/form/SearchBar";
import BookAddModal from "@/features/book/BookAddModal";
import BookUpdateModal from "@/features/book/BookUpdateModal";
import BookDeleteModal from "@/features/book/BookDeleteModal";
import {getBooks} from "@/services/book/bookService";
import {usePaginatedTable} from "@/hooks/usePaginatedTable";
import Image from "next/image";
import {formatPrice} from "@/lib/utils/currency";
import {Role} from "@/lib/auth/role";
import {useRouter} from "next/navigation";
import {useBookContext} from "@/context/BookContext";

interface Props {
	role: Role | null;
}

const BookTable: React.FC<Props> = ({role}) => {
	const headers = ["Cover Image", "Title", "Authors", "Publication Date", "Price", "Availability"];
	if (role !== Role.USER) headers.push("Actions");
	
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
	} = usePaginatedTable(getBooks);
	
	const start = data?.totalElements ? (currentPage - 1) * pageSize + 1 : 0;
	const end = Math.min(currentPage * pageSize, data?.totalElements ?? 0);
	
	const {setSelectedBook} = useBookContext();
	const router = useRouter();
	
	return (
		<div
			className="w-[90vw] sm:w-fit overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
			<div className="max-w-full overflow-x-auto">
				<div className="min-w-auto">
					<div className="flex items-center justify-between">
						<TablePageSizeSelector pageSize={pageSize} onChange={handlePageSizeChange}/>
						
						<SearchBar
							placeholder="Search by title, author, date or price"
							value={searchValue}
							onChange={setSearchValue}
							onSearch={() => fetchData(1, pageSize, searchValue)}
							className={role === Role.USER ? 'mr-2' : ''}
						/>
						
						{
							role !== Role.USER &&
							<div className="p-4">
								<BookAddModal formFieldId="book_add" onChange={handleTableRefresh}/>
							</div>
						}
					</div>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<Table>
						<TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
							<TableRow>
								{headers.map((header) => (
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
							{data?.content?.map((book) => (
								<TableRow key={book.id} className="divide-x divide-gray-200 dark:divide-white/[0.05]">
									<TableCell className="px-3 py-2 text-gray-500 text-center text-theme-md dark:text-gray-400">
										<Image
											src={book.coverImageUrl ?? ""}
											alt={book.title ?? "Cover image"}
											width={180}
											height={180}
											className="rounded-md object-cover w-[180px] h-[180px] sm:w-[140px] sm:h-[140px] xs:w-[100px] xs:h-[100px]"
											unoptimized
										/>
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										<button
											onClick={() => {
												setSelectedBook(book);
												router.push(`/books/${book.id}`);
											}}
											className="text-blue-500 hover:underline"
										>
											{book.title}
										</button>
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											(book.authors?.length ?? 0) > 0
												? book.authors
													.map(a => `${a.firstName} ${a.lastName}`)
													.join(", ")
												: "No Author"
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											book.publicationDate
												? new Date(book.publicationDate)
													.toLocaleDateString("en-US", {
														year: "numeric",
														month: "long",
														day: "numeric"
													})
												: "N/A"
										}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{formatPrice(book.price, book.currency)}
									</TableCell>
									
									<TableCell className="px-5 py-3 text-gray-500 text-center dark:text-gray-400">
										{
											book.stockQuantity > 5
												? `In stock: ${book.stockQuantity} copies` : book.stockQuantity > 0
													? `Only ${book.stockQuantity} left`
													: "Out of stock"
										}
									</TableCell>
									
									{
										role !== Role.USER &&
										<TableCell className="px-5 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
											<BookUpdateModal
												formFieldId="book_update"
												book={book}
												onChange={handleTableRefresh}
											/>
											
											{
												role === Role.ADMIN &&
												<BookDeleteModal
													book={book}
													onChange={handleTableRefresh}
												/>
											}
										</TableCell>
									}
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

export default BookTable;
