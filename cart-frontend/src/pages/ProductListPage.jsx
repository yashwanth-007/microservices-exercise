import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../features/product/productSlice';
import {
    selectAllProducts,
    selectProductLoading,
    selectProductError,
} from '../features/product/productSelectors';
import ProductTable  from '../components/ProductTable';
import ProductFilterBar from '../components/ProductFilterBar';  // NEW
import ErrorMessage  from '../components/ErrorMessage';   // NEW
import useProductFilter from '../hooks/useProductFilter';       // NEW

function ProductListPage() {
    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    const loading  = useSelector(selectProductLoading);
    const error    = useSelector(selectProductError);

    // All filter logic encapsulated in the hook
    const {
        searchName,  setSearchName,
        maxPrice,    setMaxPrice,
        minStock,    setMinStock,
        sortField,   setSortField,
        sortOrder,   setSortOrder,
        filtered,
        clearFilters,
        isFiltered,
        resultCount,
        totalCount,
    } = useProductFilter(products);


    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Spinner handled globally — no local loading check needed
    if (loading) return null;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Products</h2>
                <Link to="/add-product" style={styles.addLink}>+ Add Product</Link>
            </div>

            <ErrorMessage message={error} />

            {/* Filter bar — always visible once data loads */}
            <ProductFilterBar
                searchName={searchName}   setSearchName={setSearchName}
                maxPrice={maxPrice}       setMaxPrice={setMaxPrice}
                minStock={minStock}       setMinStock={setMinStock}
                sortField={sortField}     setSortField={setSortField}
                sortOrder={sortOrder}     setSortOrder={setSortOrder}
                clearFilters={clearFilters}
                isFiltered={isFiltered}
                resultCount={resultCount}
                totalCount={totalCount}
            />

            {filtered.length === 0 ? (
                <div style={styles.empty}>
                    <p>
                        {isFiltered
                            ? '🔍 No products match your filters.'
                            : '📭 No products found. Add one to get started!'}
                    </p>
                    {isFiltered && (
                        <button style={styles.clearBtn} onClick={clearFilters}>
                            Clear filters
                        </button>
                    )}
                </div>
            ) : (
                <ProductTable products={filtered} />
            )}
        </div>
    );
}

const styles = {
    "container": { "padding": '2rem' },
    "info":      { "color": '#555' },
    "header":    {
        "display":        'flex',
        "justifyContent": 'space-between',
        "alignItems":     'center',
        "marginBottom":   '1rem',
    },
    "title":     { "margin": 0 },
    "addLink":   {
        "backgroundColor": '#2ecc71',
        "color":           '#fff',
        "padding":         '8px 16px',
        "borderRadius":    '4px',
        "textDecoration":  'none',
        "fontWeight":      'bold',
        "fontSize":        '0.9rem',
    },
    "empty":     { "textAlign": 'center', "padding": '3rem', "color": '#888' },
    "clearBtn":  {
        "marginTop":       '0.5rem',
        "backgroundColor": 'transparent',
        "border":          '1px solid #dc3545',
        "color":           '#dc3545',
        "padding":         '6px 16px',
        "borderRadius":    '4px',
        "cursor":          'pointer',
    },
};

export default ProductListPage;