import { productApi } from './axiosConfig';

export const productService = {
    getAll: () => productApi.get('/products'),
    getById: (id) => productApi.get(`/products/${id}`),
    create: (product) => productApi.post('/products', product),
    update: (id, product) => productApi.put(`/products/${id}`, product),
    delete: (id) => productApi.delete(`/products/${id}`),

    // NEW
    getPaginated: (page, size, sortBy) =>
        productApi.get(`/products/paginated?page=${page}&size=${size}&sortBy=${sortBy}`),
};