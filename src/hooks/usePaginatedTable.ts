import {useState, useEffect} from "react";

export const usePaginatedTable = <T>(
	fetchFn: (page: number, size: number, search?: string) => Promise<{
		content: T[];
		totalElements: number;
		totalPages: number
	}>,
	initialPageSize = 5
) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [pageSize, setPageSize] = useState(initialPageSize);
	const [searchValue, setSearchValue] = useState("");
	const [data, setData] = useState<{ content: T[]; totalElements: number; totalPages: number }>();
	
	const fetchData = async (page = currentPage, size = pageSize, search = searchValue) => {
		const response = await fetchFn(page, size, search);
		setData(response);
	};
	
	const handlePageChange = (page: number) => setCurrentPage(page);
	
	const handlePageSizeChange = (size: number) => {
		setPageSize(size);
		setCurrentPage(1);
	};
	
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
		}
	};
	
	useEffect(() => {
		fetchData().then();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentPage, pageSize]);
	
	return {
		data,
		currentPage,
		pageSize,
		searchValue,
		setSearchValue,
		fetchData,
		handlePageChange,
		handlePageSizeChange,
		handleTableRefresh,
	};
};
