import { useDispatch }   from 'react-redux';
import { deleteProduct } from '../features/product/productSlice';
import usePagination     from '../hooks/usePagination';
import Pagination        from '../components/Pagination';
import ErrorMessage      from '../components/ErrorMessage';

import { Link } from 'react-router-dom';
function ProductPaginatedPage() {
    const dispatch = useDispatch();

    const {
        content,
        totalPages,
        totalElements,
        currentPage,
        pageSize,
        sortBy,
        loading,
        goToPage,
        changePageSize,
        changeSortBy,
        pageNumbers,
        isFirstPage,
        isLastPage,
        startItem,
        endItem,
    } = usePagination();

    const handleDelete = (id) => {
        if (!window.confirm('Delete this product?')) return;
        dispatch(deleteProduct(id));
        // re-fetch current page after delete
        goToPage(currentPage);
    };

    if (loading) return null;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Products (Paginated)</h2>
                <Link to="/add-product" style={styles.addLink}>+ Add Product</Link>
            </div>

            {content.length === 0 ? (
                <p style={styles.empty}>
                    No products on this page. Try a different page or add products.
                </p>
            ) : (
                <>
                    <table style={styles.table}>
                        <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Price ($)</th>
                            <th style={styles.th}>Stock</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {content.map(product => (
                            <tr key={product.id} style={styles.tr}>
                                <td style={styles.td}>{product.id}</td>
                                <td style={styles.td}>{product.name}</td>
                                <td style={styles.td}>
                                    {product.price != null ? product.price.toFixed(2) : '0.00'}
                                </td>
                                <td style={styles.td}>{product.stock}</td>
                                <td style={styles.td}>
                                    <button
                                        style={styles.deleteBtn}
                                        onClick={() => handleDelete(product.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalElements={totalElements}
                        pageSize={pageSize}
                        sortBy={sortBy}
                        startItem={startItem}
                        endItem={endItem}
                        isFirstPage={isFirstPage}
                        isLastPage={isLastPage}
                        pageNumbers={pageNumbers}
                        goToPage={goToPage}
                        changePageSize={changePageSize}
                        changeSortBy={changeSortBy}
                    />
                </>
            )}
        </div>
    );
}

const styles = {
    container: { padding: '2rem' },
    header:    {
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'center',
        marginBottom:   '1rem',
    },
    title:     { margin: 0 },
    addLink:   {
        backgroundColor: '#2ecc71',
        color:           '#fff',
        padding:         '8px 16px',
        borderRadius:    '4px',
        textDecoration:  'none',
        fontWeight:      'bold',
        fontSize:        '0.9rem',
    },
    empty:     { color: '#888', padding: '2rem 0' },
    table:     { width: '100%', borderCollapse: 'collapse' },
    th:        {
        border:          '1px solid #ddd',
        padding:         '10px',
        backgroundColor: '#f4f4f4',
        textAlign:       'left',
    },
    tr:        { borderBottom: '1px solid #eee' },
    td:        { border: '1px solid #ddd', padding: '10px' },
    deleteBtn: {
        backgroundColor: '#e74c3c',
        color:           '#fff',
        border:          'none',
        padding:         '6px 12px',
        cursor:          'pointer',
        borderRadius:    '4px',
    },
};

export default ProductPaginatedPage;