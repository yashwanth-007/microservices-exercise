import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios'; // Ensure axios is imported [cite: 225]

// 1. Export the Async Thunk as a named export [cite: 272]
export const fetchProducts = createAsyncThunk(
    'product/fetchProducts',
    async (_, { rejectWithValue }) => {
        try {
            // Points directly to your Product Service backend running on port 8081
            const response = await axios.get('http://localhost:8081/api/products');
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch database products');
        }
    }
);

const productSlice = createSlice({
    name: 'product',
    initialState: {
        list: [], // Matches our table looping structure [cite: 262]
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.list = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'An error occurred';
            });
    },
});

// 2. Export the reducer as the DEFAULT export
export default productSlice.reducer;