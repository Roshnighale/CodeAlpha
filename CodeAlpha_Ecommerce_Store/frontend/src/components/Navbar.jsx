import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          CodeAlpha<span style={{ color: 'var(--color-accent)' }}>Store</span>
        </Link>

        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Shop</Link>
          {userInfo?.role === 'admin' && (
            <Link to="/admin" style={styles.link}>Admin</Link>
          )}
          {userInfo && (
            <Link to="/orders" style={styles.link}>My Orders</Link>
          )}
          <Link to="/cart" style={styles.cartLink}>
            Cart
            {itemCount > 0 && <span style={styles.cartBadge}>{itemCount}</span>}
          </Link>
          {userInfo ? (
            <>
              <span style={styles.userName}>Hi, {userInfo.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    background: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-line)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 72,
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.4rem',
    fontWeight: 700,
    color: 'var(--color-ink)',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
  },
  link: {
    fontSize: '0.92rem',
    fontWeight: 500,
    color: 'var(--color-ink-soft)',
  },
  cartLink: {
    position: 'relative',
    fontSize: '0.92rem',
    fontWeight: 600,
    color: 'var(--color-ink)',
  },
  cartBadge: {
    position: 'absolute',
    top: -10,
    right: -16,
    background: 'var(--color-accent)',
    color: '#fff',
    fontSize: '0.65rem',
    fontWeight: 700,
    borderRadius: '100px',
    padding: '1px 6px',
    minWidth: 16,
    textAlign: 'center',
  },
  userName: {
    fontSize: '0.88rem',
    color: 'var(--color-ink-soft)',
  },
};

export default Navbar;
