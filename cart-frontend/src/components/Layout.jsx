import { Outlet } from 'react-router-dom';
import Navbar        from './Navbar';
import GlobalFeedback from './GlobalFeedback';

function Layout() {
    return (
        <div style={styles.wrapper}>
            <GlobalFeedback />
            <Navbar />
            <main style={styles.main}>
                <Outlet />   {/* child route renders here */}
            </main>
        </div>
    );
}

const styles = {
    wrapper: {
        minHeight:       '100vh',
        backgroundColor: '#f0f2f5',
    },
    main: {
        maxWidth:        '1200px',
        margin:          '0 auto',
        padding:         '2rem 1.5rem',
    },
};

export default Layout;