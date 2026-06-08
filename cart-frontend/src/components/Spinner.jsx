function Spinner({ message = 'Loading...' }) {
    return (
        <div style={styles.overlay}>
            <div style={styles.box}>
                <div style={styles.spinner} />
                <p style={styles.text}>{message}</p>
            </div>
        </div>
    );
}

const spin = `
    @keyframes spin {
        0%   { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

// Inject keyframes once into the document
if (!document.getElementById('spinner-style')) {
    const style = document.createElement('style');
    style.id = 'spinner-style';
    style.textContent = spin;
    document.head.appendChild(style);
}

const styles = {
    overlay: {
        position:        'fixed',
        top:             0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.35)',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        zIndex:          9999,
    },
    box: {
        backgroundColor: '#fff',
        borderRadius:    '12px',
        padding:         '2rem 3rem',
        display:         'flex',
        flexDirection:   'column',
        alignItems:      'center',
        gap:             '1rem',
        boxShadow:       '0 4px 20px rgba(0,0,0,0.2)',
    },
    spinner: {
        width:           '48px',
        height:          '48px',
        border:          '5px solid #e0e0e0',
        borderTop:       '5px solid #3498db',
        borderRadius:    '50%',
        animation:       'spin 0.8s linear infinite',
    },
    text: {
        color:           '#555',
        fontSize:        '0.95rem',
        margin:          0,
    },
};

export default Spinner;