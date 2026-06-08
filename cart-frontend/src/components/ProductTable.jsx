import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, clearCartStatus, initCart } from '../features/cart/cartSlice';
import {
    selectCartId,
    selectCartLoading,
    selectCartError,
    selectCartSuccess,
} from '../features/cart/cartSelectors';
import { deleteProduct } from '../features/product/productSlice';

const USER_ID = 1;

function ProductTable({ products }) {
    const dispatch = useDispatch();
    const cartId   = useSelector(selectCartId);
    const loading  = useSelector(selectCartLoading);
    const error    = useSelector(selectCartError);
    const success  = useSelector(selectCartSuccess);

    const [quantities, setQuantities] = useState({});

    const getQuantity = (id) => quantities[id] || 1;

    const handleQuantityChange = (id, value) => {
        setQuantities({ ...quantities, [id]: Math.max(1, Number(value)) });
    };

    const handleAddToCart = async (productId) => {
        let activeCartId = cartId;

        // Auto-create cart if not yet initialised
        if (!activeCartId) {
            const result = await dispatch(initCart(USER_ID));
            if (initCart.fulfilled.match(result)) {
                activeCartId = result.payload.id;
            } else {
                return; // initCart failed — error already in Redux state
            }
        }

        dispatch(addToCart({
            cartId:    activeCartId,
            productId,
            quantity:  getQuantity(productId),
        }));

        setTimeout(() => dispatch(clearCartStatus()), 3000);
    };

    const handleDelete = (id) => {
        if (!window.confirm('Delete this product?')) return;
        dispatch(deleteProduct(id));
    };

    return (
        <div>
            {error   && <p style={styles.error}>{error}</p>}
            {success && <p style={styles.success}>Item added to cart! ✓</p>}

            <table style={styles.table}>
                <thead>
                <tr>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Price ($)</th>
                    <th style={styles.th}>Stock</th>
                    <th style={styles.th}>Qty</th>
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
                            <input
                                style={styles.qtyInput}
                                type="number"
                                min="1"
                                max={product.stock}
                                value={getQuantity(product.id)}
                                onChange={(e) =>
                                    handleQuantityChange(product.id, e.target.value)}
                            />
                        </td>
                        <td style={styles.td}>
                            <button
                                style={loading ? styles.addBtnDisabled : styles.addBtn}
                                onClick={() => handleAddToCart(product.id)}
                                disabled={loading}>
                                Add to Cart
                            </button>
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
        </div>
    );
}

const styles = {
    table:          { width: '100%', borderCollapse: 'collapse', marginTop: '1rem' },
    th:             { border: '1px solid #ddd', padding: '10px',
        backgroundColor: '#f4f4f4', textAlign: 'left' },
    tr:             { borderBottom: '1px solid #eee' },
    td:             { border: '1px solid #ddd', padding: '10px' },
    qtyInput:       { width: '55px', padding: '4px', textAlign: 'center' },
    addBtn:         { backgroundColor: '#3498db', color: '#fff', border: 'none',
        padding: '6px 12px', cursor: 'pointer', borderRadius: '4px',
        marginRight: '6px' },
    addBtnDisabled: { backgroundColor: '#aaa', color: '#fff', border: 'none',
        padding: '6px 12px', borderRadius: '4px', marginRight: '6px' },
    deleteBtn:      { backgroundColor: '#e74c3c', color: '#fff', border: 'none',
        padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' },
    error:          { color: 'red', fontWeight: 'bold', marginBottom: '0.5rem' },
    success:        { color: 'green', fontWeight: 'bold', marginBottom: '0.5rem' },
};

export default ProductTable;