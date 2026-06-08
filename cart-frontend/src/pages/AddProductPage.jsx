import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProduct, clearStatus } from '../features/product/productSlice';
import {
    selectProductLoading,
    selectProductError,
    selectProductSuccess,
} from '../features/product/productSelectors';
import ErrorMessage   from '../components/ErrorMessage';    // NEW
import SuccessMessage from '../components/SuccessMessage';  // NEW
import { useNavigate } from 'react-router-dom';   // NEW

const initialForm = { name: '', price: '', stock: '' };

function AddProductPage() {
    const dispatch = useDispatch();
    const loading  = useSelector(selectProductLoading);
    const error    = useSelector(selectProductError);
    const success  = useSelector(selectProductSuccess);
    const navigate = useNavigate();

    const [form, setForm]             = useState(initialForm);
    const [localError, setLocalError] = useState(null);

    useEffect(() => {
        return () => dispatch(clearStatus());
    }, [dispatch]);

    useEffect(() => {
        if (success) {
            setForm(initialForm);
            // Redirect to products list after 1.5s
            const timer = setTimeout(() => navigate('/'), 1500);
            return () => clearTimeout(timer);
        }
    }, [success, navigate]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setLocalError(null);
    };

    const validate = () => {
        if (!form.name || form.name.length < 2)
            return 'Name must be at least 2 characters.';
        if (!form.price || Number(form.price) <= 0)
            return 'Price must be greater than 0.';
        if (form.stock === '' || Number(form.stock) < 0)
            return 'Stock must be 0 or greater.';
        return null;
    };

    const handleSubmit = (e) => {
        if (e) {
            if (typeof e.preventDefault === 'function') {
                e.preventDefault();
            }
        }
        const validationError = validate();
        if (validationError) { setLocalError(validationError); return; }
        dispatch(createProduct({
            name:  form.name,
            price: Number(form.price),
            stock: Number(form.stock),
        }));
    };

    return (
        <div style={styles.container}>
            <h2>Add New Product</h2>

            {/* Local validation error */}
            <ErrorMessage message={localError}
                          onDismiss={() => setLocalError(null)} />

            {/* Redux/API error */}
            <ErrorMessage message={error} />

            {/* Success */}
            <SuccessMessage
                message={success ? 'Product created successfully!' : null}
                onDismiss={() => dispatch(clearStatus())}
            />

            <form style={styles.form} onSubmit={handleSubmit}>
                <label style={styles.label}>Product Name</label>
                <input
                    style={styles.input}
                    name="name"
                    placeholder="e.g. Laptop"
                    value={form.name}
                    onChange={handleChange}
                />

                <label style={styles.label}>Price ($)</label>
                <input
                    style={styles.input}
                    name="price"
                    type="number"
                    step="0.01"
                    placeholder="e.g. 999.99"
                    value={form.price}
                    onChange={handleChange}
                />

                <label style={styles.label}>Stock</label>
                <input
                    style={styles.input}
                    name="stock"
                    type="number"
                    placeholder="e.g. 50"
                    value={form.stock}
                    onChange={handleChange}
                />

                <button
                    style={loading ? styles.btnDisabled : styles.btn}
                    type="submit"
                    disabled={loading}>
                    {loading ? 'Creating...' : 'Create Product'}
                </button>
            </form>
        </div>
    );
}

const styles = {
    container:   { padding: '2rem', maxWidth: '480px' },
    form:        { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
    label:       { fontWeight: 'bold', fontSize: '0.9rem' },
    input:       { padding: '10px', fontSize: '1rem', border: '1px solid #ccc',
        borderRadius: '4px' },
    btn:         { padding: '10px 20px', backgroundColor: '#2ecc71', color: '#fff',
        border: 'none', borderRadius: '4px', cursor: 'pointer',
        fontSize: '1rem' },
    btnDisabled: { padding: '10px 20px', backgroundColor: '#aaa', color: '#fff',
        border: 'none', borderRadius: '4px', fontSize: '1rem' },
};

export default AddProductPage;