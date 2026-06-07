import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../features/product/productSlice';

// Instantiate the configuration map cleanly
export const store = configureStore({
    reducer: {
        product: productReducer
    }
});