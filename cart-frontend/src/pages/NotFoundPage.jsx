import { useNavigate, useLocation } from 'react-router-dom';

function NotFoundPage() {
    const navigate  = useNavigate();
    const location  = useLocation();

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.code}>404</h1>
                <h2 style={styles.title}>Page Not Found</h2>
                <p style={styles.path}>
                    <code>{location.pathname}</code> does not exist.
                </p>
                <div style={styles.actions}>
                    <button style={styles.primaryBtn}
                            onClick={() => navigate('/')}>
                        Go to Products
                    </button>
                    <button style={styles.secondaryBtn}
                            onClick={() => navigate(-1)}>
                        ← Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container:    {
        display:         'flex',
        justifyContent:  'center',
        alignItems:      'center',
        minHeight:       'calc(100vh - 60px)',
        backgroundColor: '#f8f9fa',
    },
    card:         {
        backgroundColor: '#fff',
        borderRadius:    '12px',
        padding:         '3rem 4rem',
        textAlign:       'center',
        boxShadow:       '0 4px 20px rgba(0,0,0,0.08)',
        maxWidth:        '480px',
        width:           '100%',
    },
    code:         { fontSize: '5rem', color: '#3498db', margin: 0 },
    title:        { fontSize: '1.5rem', color: '#2c3e50', marginTop: '0.5rem' },
    path:         { color: '#888', fontSize: '0.95rem', margin: '1rem 0 2rem' },
    actions:      { display: 'flex', gap: '1rem', justifyContent: 'center' },
    primaryBtn:   {
        backgroundColor: '#3498db',
        color:           '#fff',
        border:          'none',
        padding:         '10px 24px',
        borderRadius:    '6px',
        cursor:          'pointer',
        fontWeight:      'bold',
        fontSize:        '0.95rem',
    },
    secondaryBtn: {
        backgroundColor: 'transparent',
        color:           '#3498db',
        border:          '1px solid #3498db',
        padding:         '10px 24px',
        borderRadius:    '6px',
        cursor:          'pointer',
        fontWeight:      'bold',
        fontSize:        '0.95rem',
    },
};

export default NotFoundPage;