"use client";

import React from "react";
import {
	Pagination as ShadcnPagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious
} from "@/components/ui/pagination";

type PaginationProps = {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = (
	{
		currentPage,
		totalPages,
		onPageChange
	}
) => {
	const startPage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
	const endPage = Math.min(totalPages, startPage + 2);
	
	const pagesAroundCurrent = Array.from(
		{length: endPage - startPage + 1},
		(_, i) => startPage + i
	);
	
	return (
		<ShadcnPagination>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						href="#"
						onClick={(e) => {
							e.preventDefault();
							if (currentPage > 1) onPageChange(currentPage - 1);
						}}
						className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
					/>
				</PaginationItem>
				
				{startPage > 1 && (
					<>
						<PaginationItem>
							<PaginationLink
								href="#"
								onClick={(e) => {
									e.preventDefault();
									onPageChange(1);
								}}
								isActive={currentPage === 1}
							>
								1
							</PaginationLink>
						</PaginationItem>
						{startPage > 2 && (
							<PaginationItem>
								<PaginationEllipsis/>
							</PaginationItem>
						)}
					</>
				)}
				
				{pagesAroundCurrent.map((page) => (
					<PaginationItem key={page}>
						<PaginationLink
							href="#"
							onClick={(e) => {
								e.preventDefault();
								onPageChange(page);
							}}
							isActive={currentPage === page}
						>
							{page}
						</PaginationLink>
					</PaginationItem>
				))}
				
				{endPage < totalPages && (
					<>
						{endPage < totalPages - 1 && (
							<PaginationItem>
								<PaginationEllipsis/>
							</PaginationItem>
						)}
						<PaginationItem>
							<PaginationLink
								href="#"
								onClick={(e) => {
									e.preventDefault();
									onPageChange(totalPages);
								}}
								isActive={currentPage === totalPages}
							>
								{totalPages}
							</PaginationLink>
						</PaginationItem>
					</>
				)}
				
				<PaginationItem>
					<PaginationNext
						href="#"
						onClick={(e) => {
							e.preventDefault();
							if (currentPage < totalPages) onPageChange(currentPage + 1);
						}}
						className={
							currentPage === totalPages ? "pointer-events-none opacity-50" : ""
						}
					/>
				</PaginationItem>
			</PaginationContent>
		</ShadcnPagination>
	);
};

export default Pagination;
