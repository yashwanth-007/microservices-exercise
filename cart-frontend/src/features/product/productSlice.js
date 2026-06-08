import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productService } from '../../services/productService';

// ─── Async Thunks ────────────────────────────────────────────────

export const fetchProducts = createAsyncThunk(
    'product/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await productService.getAll();
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Failed to fetch products'
            );
        }
    }
);

export const createProduct = createAsyncThunk(
    'product/create',
    async (product, { rejectWithValue }) => {
        try {
            const response = await productService.create(product);
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message ||
                err.response?.data?.name ||
                'Failed to create product'
            );
        }
    }
);

export const deleteProduct = createAsyncThunk(
    'product/delete',
    async (id, { rejectWithValue }) => {
        try {
            await productService.delete(id);
            return id; // return id so reducer can remove it from state
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Failed to delete product'
            );
        }
    }
);

// ─── Slice ───────────────────────────────────────────────────────

const productSlice = createSlice({
    name: 'product',
    initialState: {
        items:   [],
        loading: false,
        error:   null,
        success: false,
    },
    reducers: {
        // reset success/error flags between actions
        clearStatus(state) {
            state.error   = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder

            // ── fetchProducts ──────────────────────────
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error   = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items   = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            })

            // ── createProduct ──────────────────────────
            .addCase(createProduct.pending, (state) => {
                state.loading = true;
                state.error   = null;
                state.success = false;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.items.push(action.payload); // add new product to store
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            })

            // ── deleteProduct ──────────────────────────
            .addCase(deleteProduct.pending, (state) => {
                state.loading = true;
                state.error   = null;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.loading = false;
                // remove deleted product from store by id
                state.items = state.items.filter(p => p.id !== action.payload);
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.loading = false;
                state.error   = action.payload;
            });
    },
});

export const { clearStatus } = productSlice.actions;
export default productSlice.reducer;