"use client";

import React, {useEffect, useState} from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHeader,
	TableRow
} from "@/components/ui/table";

import TablePageSizeSelector from "@/components/form/TablePageSizeSelector";
import Pagination from "@/components/tables/Pagination";
import {getNewImages} from "@/services/common/imageService";
import {ImageResponse} from "@/models/common";
import ImageAddModal from "@/features/settings/images/ImageAddModal";
import ImageUpdateModal from "@/features/settings/images/ImageUpdateModal";
import ImageDeleteModal from "@/features/settings/images/ImageDeleteModal";
import Image from "next/image";
import {ImageZoom} from "@/components/ui/shadcn-io/image-zoom";

const ImageTable = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const [pageSize, setPageSize] = useState(5);
	const [data, setData] = useState<ImageResponse | null>(null);
	const start = (data?.totalElements ?? 0) ? (currentPage - 1) * pageSize + 1 : 0;
	const end = Math.min(currentPage * pageSize, data?.totalElements ?? 0);
	
	const fetchData = async (page = currentPage, size = pageSize) => {
		const response = await getNewImages(page, size);
		setData(response);
	};
	
	const handlePageChange = async (page: number) => {
		await fetchData(page, pageSize);
		setCurrentPage(page);
	};
	
	useEffect(() => {
		fetchData(currentPage, pageSize).then();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentPage, pageSize]);
	
	const handlePageSizeChange = async (newPageSize: number) => {
		setPageSize(newPageSize);
		setCurrentPage(1);
		await fetchData(1, newPageSize);
	};
	
	const handleTableRefresh = async () => {
		const currentCount = data?.images?.length ?? 0;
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
					<div className="flex justify-between">
						<TablePageSizeSelector pageSize={pageSize} onChange={handlePageSizeChange}/>
						<div className="p-4">
							<ImageAddModal
								formFieldId="cover_image_add"
								onChange={handleTableRefresh}
								required={[true, false, false]}
							/>
						</div>
					</div>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<Table>
						<TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
							<TableRow>
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-start text-theme-lg dark:text-gray-400"
								>
									Image
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-start text-theme-lg dark:text-gray-400"
								>
									Alternative Text
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-start text-theme-lg dark:text-gray-400"
								>
									Width
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-start text-theme-lg dark:text-gray-400"
								>
									Height
								</TableCell>
								
								<TableCell
									isHeader
									className="px-5 py-3 font-bold text-gray-500 text-start text-theme-lg dark:text-gray-400"
								>
									Actions
								</TableCell>
							</TableRow>
						</TableHeader>
						
						<TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
							{data?.images.map((image) => (
								<TableRow key={image.id} className="divide-x divide-gray-200 dark:divide-white/[0.05]">
									<TableCell className="px-5 py-4 sm:px-6 text-gray-500 text-start dark:text-gray-400">
										<ImageZoom zoomMargin={100}>
											<Image
												src={image?.src ?? ""}
												alt={image?.alt ?? 'Image'}
												width={180}
												height={180}
												className={`
													rounded-md object-cover w-[180px] h-[180px]
													sm:w-[140px] sm:h-[140px] xs:w-[100px] xs:h-[100px]
												`}
												unoptimized
											/>
										</ImageZoom>
									</TableCell>
									
									<TableCell className="px-5 py-4 sm:px-6 text-gray-500 text-start dark:text-gray-400">
										{image.alt}
									</TableCell>
									
									<TableCell className="px-5 py-4 sm:px-6 text-gray-500 text-start dark:text-gray-400">
										{image.width}
									</TableCell>
									
									<TableCell className="px-5 py-4 sm:px-6 text-gray-500 text-start dark:text-gray-400">
										{image.height}
									</TableCell>
									
									<TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
										<ImageUpdateModal
											formFieldId="cover_image_update"
											image={image}
											onChange={handleTableRefresh}
											required={[true, true, false, false]}
										/>
										
										<ImageDeleteModal
											image={image}
											onChange={handleTableRefresh}
										/>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
					
					<hr className="border-gray-200 dark:border-white/[0.05]"/>
					
					<div className="flex justify-between">
						<div className="px-4 py-6 text-gray-500 text-start dark:text-gray-400">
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

export default ImageTable;
