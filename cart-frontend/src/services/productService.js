import { productApi } from './axiosConfig';

export const productService = {
    getAll: () => productApi.get('/products'),
    getById: (id) => productApi.get(`/products/${id}`),
    create: (product) => productApi.post('/products', product),
    update: (id, product) => productApi.put(`/products/${id}`, product),
    delete: (id) => productApi.delete(`/products/${id}`),
};