import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initCart, fetchCartItems, clearCartStatus } from '../features/cart/cartSlice';
import {
    selectCartId,
    selectCartItems,
    selectCartLoading,
    selectCartError,
} from '../features/cart/cartSelectors';
import ErrorMessage from '../components/ErrorMessage';

// Hardcoded userId for now — auth comes in a real project
const USER_ID = 1;

function CartPage() {
    const dispatch = useDispatch();
    const cartId   = useSelector(selectCartId);
    const items    = useSelector(selectCartItems);
    const loading  = useSelector(selectCartLoading);
    const error    = useSelector(selectCartError);

    // On mount: create cart if none exists, then fetch its items
    useEffect(() => {
        const loadCart = async () => {
            let activeCartId = cartId;
            if (!activeCartId) {
                const result = await dispatch(initCart(USER_ID));
                if (initCart.fulfilled.match(result)) {
                    activeCartId = result.payload.id;
                }
            }
            if (activeCartId) {
                dispatch(fetchCartItems(activeCartId));
            }
        };
        loadCart();

        return () => dispatch(clearCartStatus());
    }, [dispatch]);

    if (loading) return <p style={styles.info}>Loading cart...</p>;

    return (
        <div style={styles.container}>
            <h2>🛒 My Cart</h2>
            {cartId && <p style={styles.cartId}>Cart ID: {cartId}</p>}

            {error && <p style={styles.error}>{error}</p>}

            <ErrorMessage                                   // NEW
                message={error}
                onDismiss={() => dispatch(clearCartStatus())}
            />


            {items.length === 0 ? (
                <p style={styles.info}>Your cart is empty. Add some products!</p>
            ) : (
                <table style={styles.table}>
                    <thead>
                    <tr>
                        <th style={styles.th}>Item ID</th>
                        <th style={styles.th}>Product ID</th>
                        <th style={styles.th}>Quantity</th>
                    </tr>
                    </thead>
                    <tbody>
                    {items.map(item => (
                        <tr key={item.id}>
                            <td style={styles.td}>{item.id}</td>
                            <td style={styles.td}>{item.productId}</td>
                            <td style={styles.td}>{item.quantity}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

const styles = {
    container: { padding: '2rem' },
    cartId:    { color: '#888', fontSize: '0.85rem', marginBottom: '1rem' },
    info:      { color: '#555' },
    error:     { color: 'red', fontWeight: 'bold' },
    table:     { width: '100%', borderCollapse: 'collapse', marginTop: '1rem' },
    th:        { border: '1px solid #ddd', padding: '10px',
        backgroundColor: '#f4f4f4', textAlign: 'left' },
    td:        { border: '1px solid #ddd', padding: '10px' },
};

export default CartPage;