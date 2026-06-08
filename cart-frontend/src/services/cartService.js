import { cartApi } from './axiosConfig';

export const cartService = {
    createCart:    (userId) => cartApi.post(`/carts?userId=${userId}`),
    getCart:       (cartId) => cartApi.get(`/carts/${cartId}`),
    addItem:       (cartId, productId, quantity) =>
        cartApi.post(`/carts/${cartId}/items?productId=${productId}&quantity=${quantity}`),
    getItems:      (cartId) => cartApi.get(`/carts/${cartId}/items`),
};