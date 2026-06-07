import { productService } from '../services/productService';

function ProductTable({ products, onRefresh }) {

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await productService.delete(id);
            onRefresh();
        } catch {
            alert('Failed to delete product.');
        }
    };

    return (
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
            {products.map(product => (
                <tr key={product.id} style={styles.tr}>
                    <td style={styles.td}>{product.id}</td>
                    <td style={styles.td}>{product.name}</td>
                    <td style={styles.td}>{product.price.toFixed(2)}</td>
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
    );
}

const styles = {
    table:     { width: '100%', borderCollapse: 'collapse', marginTop: '1rem' },
    th:        { border: '1px solid #ddd', padding: '10px', backgroundColor: '#f4f4f4',
        textAlign: 'left' },
    tr:        { borderBottom: '1px solid #eee' },
    td:        { border: '1px solid #ddd', padding: '10px' },
    deleteBtn: { backgroundColor: '#e74c3c', color: '#fff', border: 'none',
        padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' },
};

export default ProductTable;