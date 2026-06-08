export const selectAllProducts = (state) => state.products.items;
export const selectProductLoading = (state) => state.products.loading;
export const selectProductError = (state) => state.products.error;
export const selectProductSuccess = (state) => state.products.success;


// NEW — pagination selectors
export const selectPaginatedContent       = (state) => state.products.paginated.content;
export const selectTotalPages             = (state) => state.products.paginated.totalPages;
export const selectTotalElements          = (state) => state.products.paginated.totalElements;
export const selectCurrentPage            = (state) => state.products.paginated.currentPage;
export const selectPageSize               = (state) => state.products.paginated.pageSize;
export const selectSortBy                 = (state) => state.products.paginated.sortBy;

