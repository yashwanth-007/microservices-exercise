export const selectCartId      = (state) => state.cart.cartId;
export const selectCartItems   = (state) => state.cart.items;
export const selectCartLoading = (state) => state.cart.loading;
export const selectCartError   = (state) => state.cart.error;
export const selectCartSuccess = (state) => state.cart.success;
export const selectCartCount   = (state) => state.cart.items.length;