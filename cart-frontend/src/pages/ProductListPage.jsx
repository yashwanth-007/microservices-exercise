import { useEffect, useState } from 'react';
import { productService } from '../services/productService';
import ProductTable from '../components/ProductTable';

function ProductListPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await productService.getAll();
            setProducts(response.data);
        } catch (err) {
            setError('Failed to fetch products. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) return <p style={styles.info}>Loading products...</p>;
    if (error)   return <p style={styles.error}>{error}</p>;

    return (
        <div style={styles.container}>
            <h2>Products</h2>
            {products.length === 0
                ? <p style={styles.info}>No products found.</p>
                : <ProductTable products={products} onRefresh={fetchProducts} />
            }
        </div>
    );
}

const styles = {
    container: { padding: '2rem' },
    info:      { color: '#555' },
    error:     { color: 'red' },
};

export default ProductListPage;