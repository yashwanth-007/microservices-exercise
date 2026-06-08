import ProductListPage      from '../pages/ProductListPage';
import ProductPaginatedPage from '../pages/ProductPaginatedPage';
import AddProductPage       from '../pages/AddProductPage';
import CartPage             from '../pages/CartPage';
import NotFoundPage         from '../pages/NotFoundPage';

export const routes = [
    {
        path:      '/',
        element:   <ProductListPage />,
        label:     'Products',
        inNav:     true,
    },
    {
        path:      '/paginated',
        element:   <ProductPaginatedPage />,
        label:     'Paginated',
        inNav:     true,
    },
    {
        path:      '/add-product',
        element:   <AddProductPage />,
        label:     'Add Product',
        inNav:     true,
    },
    {
        path:      '/cart',
        element:   <CartPage />,
        label:     'Cart',
        inNav:     true,
        isCart:    true,   // flag so navbar renders badge
    },
    {
        path:      '*',
        element:   <NotFoundPage />,
        inNav:     false,
    },
];