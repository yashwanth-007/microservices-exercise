// True if ANY slice is loading
export const selectAnyLoading = (state) =>
    state.products.loading || state.cart.loading;

// First error found across all slices
export const selectGlobalError = (state) =>
    state.products.error || state.cart.error || null;