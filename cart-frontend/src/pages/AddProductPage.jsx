import { useState } from 'react';
import { productService } from '../services/productService';

const initialForm = { name: '', price: '', stock: '' };

function AddProductPage() {
    const [form, setForm]       = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError]     = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError(null);
        setSuccess(false);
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

    const handleSubmit = async () => {
        const validationError = validate();
        if (validationError) { setError(validationError); return; }

        setLoading(true);
        setError(null);
        try {
            await productService.create({
                name:  form.name,
                price: Number(form.price),
                stock: Number(form.stock),
            });
            setSuccess(true);
            setForm(initialForm);
        } catch (err) {
            const msg = err.response?.data?.message
                || err.response?.data?.name
                || 'Failed to create product.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2>Add New Product</h2>

            {error   && <p style={styles.error}>{error}</p>}
            {success && <p style={styles.success}>Product created successfully!</p>}

            <div style={styles.form}>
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
                    onClick={handleSubmit}
                    disabled={loading}>
                    {loading ? 'Creating...' : 'Create Product'}
                </button>
            </div>
        </div>
    );
}

const styles = {
    container:  { padding: '2rem', maxWidth: '480px' },
    form:       { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
    label:      { fontWeight: 'bold', fontSize: '0.9rem' },
    input:      { padding: '10px', fontSize: '1rem', border: '1px solid #ccc',
        borderRadius: '4px' },
    btn:        { padding: '10px 20px', backgroundColor: '#2ecc71', color: '#fff',
        border: 'none', borderRadius: '4px', cursor: 'pointer',
        fontSize: '1rem' },
    btnDisabled:{ padding: '10px 20px', backgroundColor: '#aaa', color: '#fff',
        border: 'none', borderRadius: '4px', fontSize: '1rem' },
    error:      { color: 'red', fontWeight: 'bold' },
    success:    { color: 'green', fontWeight: 'bold' },
};

export default AddProductPage;