import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/product/productSlice';
import {
    selectAllProducts,
    selectProductLoading,
    selectProductError,
} from '../features/product/productSelectors';
import ProductTable  from '../components/ProductTable';
import ErrorMessage  from '../components/ErrorMessage';   // NEW

function ProductListPage() {
    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    const loading  = useSelector(selectProductLoading);
    const error    = useSelector(selectProductError);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Spinner handled globally — no local loading check needed
    if (loading) return null;

    return (
        <div style={styles.container}>
            <h2>Products</h2>

            <ErrorMessage message={error} />    {/* NEW */}

            {products.length === 0
                ? <p style={styles.info}>No products found.</p>
                : <ProductTable products={products} />
            }
        </div>
    );
}

const styles = {
    container: { padding: '2rem' },
    info:      { color: '#555' },
};

export default ProductListPage;