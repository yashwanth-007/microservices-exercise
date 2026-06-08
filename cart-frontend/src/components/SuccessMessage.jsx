import { useEffect } from 'react';

function SuccessMessage({ message, onDismiss, autoDismissMs = 3000 }) {
    if (!message) return null;

    useEffect(() => {
        if (!onDismiss) return;
        const timer = setTimeout(onDismiss, autoDismissMs);
        return () => clearTimeout(timer);
    }, [message, onDismiss, autoDismissMs]);

    return (
        <div style={styles.container}>
            <span style={styles.icon}>✅</span>
            <span style={styles.text}>{message}</span>
        </div>
    );
}

const styles = {
    container: {
        display:         'flex',
        alignItems:      'center',
        gap:             '0.75rem',
        backgroundColor: '#d4edda',
        border:          '1px solid #c3e6cb',
        borderRadius:    '6px',
        padding:         '0.85rem 1rem',
        marginBottom:    '1rem',
        color:           '#155724',
    },
    icon: { fontSize: '1.1rem' },
    text: { flex: 1, fontSize: '0.95rem' },
};

export default SuccessMessage;