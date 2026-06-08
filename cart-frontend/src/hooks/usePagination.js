import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchProductsPaginated,
    setPage,
    setPageSize,
    setSortBy,
} from '../features/product/productSlice';
import {
    selectCurrentPage,
    selectPageSize,
    selectSortBy,
    selectTotalPages,
    selectTotalElements,
    selectPaginatedContent,
    selectProductLoading,
} from '../features/product/productSelectors';

function usePagination() {
    const dispatch      = useDispatch();
    const content       = useSelector(selectPaginatedContent);
    const totalPages    = useSelector(selectTotalPages);
    const totalElements = useSelector(selectTotalElements);
    const currentPage   = useSelector(selectCurrentPage);
    const pageSize      = useSelector(selectPageSize);
    const sortBy        = useSelector(selectSortBy);
    const loading       = useSelector(selectProductLoading);

    // Fetch whenever page / size / sort changes
    useEffect(() => {
        dispatch(fetchProductsPaginated({ page: currentPage, size: pageSize, sortBy }));
    }, [dispatch, currentPage, pageSize, sortBy]);

    const goToPage = useCallback((page) => {
        if (page >= 0 && page < totalPages) {
            dispatch(setPage(page));
        }
    }, [dispatch, totalPages]);

    const changePageSize = useCallback((size) => {
        dispatch(setPageSize(Number(size)));
    }, [dispatch]);

    const changeSortBy = useCallback((field) => {
        dispatch(setSortBy(field));
    }, [dispatch]);

    // Build page number array e.g. [0,1,2,3,4] capped at 5 visible pages
    const pageNumbers = () => {
        const total   = totalPages;
        const current = currentPage;
        const delta   = 2; // pages on each side of current

        let start = Math.max(0, current - delta);
        let end   = Math.min(total - 1, current + delta);

        // keep window width consistent
        if (end - start < delta * 2) {
            start = Math.max(0, end - delta * 2);
            end   = Math.min(total - 1, start + delta * 2);
        }

        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    };

    return {
        content,
        totalPages,
        totalElements,
        currentPage,
        pageSize,
        sortBy,
        loading,
        goToPage,
        changePageSize,
        changeSortBy,
        pageNumbers,
        isFirstPage: currentPage === 0,
        isLastPage:  currentPage === totalPages - 1,
        startItem:   currentPage * pageSize + 1,
        endItem:     Math.min((currentPage + 1) * pageSize, totalElements),
    };
}

export default usePagination;