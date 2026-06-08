import {
    createBrowserRouter,
    RouterProvider,
} from 'react-router-dom';
import Layout           from '../components/Layout';
import ProductListPage      from '../pages/ProductListPage';
import ProductPaginatedPage from '../pages/ProductPaginatedPage';
import AddProductPage       from '../pages/AddProductPage';
import CartPage             from '../pages/CartPage';
import NotFoundPage         from '../pages/NotFoundPage';

const router = createBrowserRouter([
    {
        path:      '/',
        element:   <Layout />,     // shared wrapper for all pages
        children:  [
            {
                index:   true,     // default child — matches "/"
                element: <ProductListPage />,
            },
            {
                path:    'paginated',
                element: <ProductPaginatedPage />,
            },
            {
                path:    'add-product',
                element: <AddProductPage />,
            },
            {
                path:    'cart',
                element: <CartPage />,
            },
            {
                path:    '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);

function AppRouter() {
    return <RouterProvider router={router} />;
}

export default AppRouter;