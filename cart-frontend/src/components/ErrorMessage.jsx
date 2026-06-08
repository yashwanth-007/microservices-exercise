function ErrorMessage({ message, onDismiss }) {
    if (!message) return null;

    return (
        <div style={styles.container}>
            <span style={styles.icon}>⚠️</span>
            <span style={styles.text}>{message}</span>
            {onDismiss && (
                <button style={styles.dismissBtn} onClick={onDismiss}>
                    ✕
                </button>
            )}
        </div>
    );
}

const styles = {
    container:  {
        display:         'flex',
        alignItems:      'center',
        gap:             '0.75rem',
        backgroundColor: '#fdecea',
        border:          '1px solid #f5c6cb',
        borderRadius:    '6px',
        padding:         '0.85rem 1rem',
        marginBottom:    '1rem',
        color:           '#721c24',
    },
    icon:       { fontSize: '1.1rem' },
    text:       { flex: 1, fontSize: '0.95rem' },
    dismissBtn: {
        background:  'none',
        border:      'none',
        cursor:      'pointer',
        color:       '#721c24',
        fontSize:    '1rem',
        fontWeight:  'bold',
        padding:     '0 4px',
    },
};

export default ErrorMessage;