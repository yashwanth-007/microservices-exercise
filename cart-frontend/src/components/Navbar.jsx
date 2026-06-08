import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSelectors';
import { routes } from '../routes/routes';

function Navbar() {
    const cartCount = useSelector(selectCartCount);

    const getLinkStyle = ({ isActive }) => ({
        ...styles.link,
        ...(isActive ? styles.linkActive : {}),
    });

    return (
        <nav style={styles.nav}>
            <span style={styles.brand}>🛍️ ShopApp</span>

            <div style={styles.links}>
                {routes
                    .filter(r => r.inNav)
                    .map(route => (
                        <NavLink
                            key={route.path}
                            to={route.path}
                            style={getLinkStyle}
                            end={route.path === '/'}>   {/* exact match for root */}
                            {route.label}
                            {route.isCart && cartCount > 0 && (
                                <span style={styles.badge}>{cartCount}</span>
                            )}
                        </NavLink>
                    ))}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        backgroundColor: '#2c3e50',
        padding:         '0 2rem',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'space-between',
        height:          '60px',
        position:        'sticky',
        top:             0,
        zIndex:          1000,
        boxShadow:       '0 2px 8px rgba(0,0,0,0.2)',
    },
    brand: {
        color:           '#fff',
        fontWeight:      'bold',
        fontSize:        '1.2rem',
        letterSpacing:   '0.5px',
    },
    links: {
        display:         'flex',
        gap:             '0.25rem',
        alignItems:      'center',
    },
    link: {
        color:           '#bdc3c7',
        textDecoration:  'none',
        fontWeight:      '500',
        fontSize:        '0.95rem',
        padding:         '8px 14px',
        borderRadius:    '6px',
        position:        'relative',
        transition:      'all 0.15s',
    },
    linkActive: {
        color:           '#fff',
        backgroundColor: 'rgba(255,255,255,0.12)',
    },
    badge: {
        backgroundColor: '#e74c3c',
        color:           '#fff',
        borderRadius:    '50%',
        padding:         '2px 7px',
        fontSize:        '0.7rem',
        marginLeft:      '6px',
        fontWeight:      'bold',
        verticalAlign:   'middle',
    },
};

export default Navbar;