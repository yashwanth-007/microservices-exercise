import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage';
import AddProductPage from './pages/AddProductPage';

function App() {
    return (
        <BrowserRouter>
            <nav style={styles.nav}>
                <Link style={styles.link} to="/">Products</Link>
                <Link style={styles.link} to="/add-product">Add Product</Link>
            </nav>

            <Routes>
                <Route path="/"            element={<ProductListPage />} />
                <Route path="/add-product" element={<AddProductPage />} />
            </Routes>
        </BrowserRouter>
    );
}

const styles = {
    nav:  { backgroundColor: '#2c3e50', padding: '1rem 2rem',
        display: 'flex', gap: '1.5rem' },
    link: { color: '#fff', textDecoration: 'none', fontWeight: 'bold' },
};

export default App;