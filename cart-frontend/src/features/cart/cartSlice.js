import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartService } from '../../services/cartService';

// ─── Async Thunks ────────────────────────────────────────────────

export const initCart = createAsyncThunk(
    'cart/init',
    async (userId, { rejectWithValue }) => {
        try {
            const response = await cartService.createCart(userId);
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Failed to create cart'
            );
        }
    }
);

export const fetchCartItems = createAsyncThunk(
    'cart/fetchItems',
    async (cartId, { rejectWithValue }) => {
        try {
            const response = await cartService.getItems(cartId);
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Failed to fetch cart items'
            );
        }
    }
);

export const addToCart = createAsyncThunk(
    'cart/addItem',
    async ({ cartId, productId, quantity }, { rejectWithValue }) => {
        try {
            const response = await cartService.addItem(cartId, productId, quantity);
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Failed to add item to cart'
            );
        }
    }
);

// ─── Slice ───────────────────────────────────────────────────────

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartId:  null,
        items:   [],
        loading: false,
        error:   null,
        success: false,
    },
    reducers: {
        clearCartStatus(state) {
            state.error   = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder

            // ── initCart ───────────────────────────────
            .addCase(initCart.pending, (state) => {
                state.loading = true;
                state.error   = null;
            })
            .addCase(initCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartId  = action.payload.id;
            })
            .addCase(initCart.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            })

            // ── fetchCartItems ─────────────────────────
            .addCase(fetchCartItems.pending, (state) => {
                state.loading = true;
                state.error   = null;
            })
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.loading = false;
                state.items   = action.payload;
            })
            .addCase(fetchCartItems.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            })

            // ── addToCart ──────────────────────────────
            .addCase(addToCart.pending, (state) => {
                state.loading = true;
                state.error   = null;
                state.success = false;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.items.push(action.payload);
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            });
    },
});

export const { clearCartStatus } = cartSlice.actions;
export default cartSlice.reducer;