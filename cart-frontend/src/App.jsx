import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from './features/cart/cartSelectors';
import ProductListPage from './pages/ProductListPage';
import ProductPaginatedPage     from './pages/ProductPaginatedPage';   // NEW
import AddProductPage  from './pages/AddProductPage';
import CartPage        from './pages/CartPage';
import GlobalFeedback  from './components/GlobalFeedback';

function App() {
    const cartCount = useSelector(selectCartCount);

    return (
        <BrowserRouter>
            <GlobalFeedback />
            <nav style={styles.nav}>
                <Link style={styles.link} to="/">Products</Link>
                <Link style={styles.link} to="/paginated">Paginated</Link>
                <Link style={styles.link} to="/add-product">Add Product</Link>
                <Link style={styles.link} to="/cart">
                    🛒 Cart
                    {cartCount > 0 && (
                        <span style={styles.badge}>{cartCount}</span>
                    )}
                </Link>
            </nav>

            <Routes>
                <Route path="/"            element={<ProductListPage />} />
                <Route path="/paginated"   element={<ProductPaginatedPage />} />
                <Route path="/add-product" element={<AddProductPage />} />
                <Route path="/cart"        element={<CartPage />} />
            </Routes>
        </BrowserRouter>
    );
}

const styles = {
    nav:   { backgroundColor: '#2c3e50', padding: '1rem 2rem',
        display: 'flex', gap: '1.5rem', alignItems: 'center' },
    link:  { color: '#fff', textDecoration: 'none', fontWeight: 'bold',
        position: 'relative' },
    badge: { backgroundColor: '#e74c3c', color: '#fff', borderRadius: '50%',
        padding: '2px 7px', fontSize: '0.75rem', marginLeft: '6px' },
};

export default App;