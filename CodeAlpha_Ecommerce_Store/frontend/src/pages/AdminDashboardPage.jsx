import { useState } from 'react';
import AdminProducts from '../components/AdminProducts';
import AdminOrders from '../components/AdminOrders';

const AdminDashboardPage = () => {
  const [tab, setTab] = useState('products');

  return (
    <div className="container" style={{ padding: '40px 24px 64px' }}>
      <p className="eyebrow">Admin</p>
      <h1 style={{ margin: '8px 0 24px' }}>Dashboard</h1>

      <div style={styles.tabs}>
        <button
          onClick={() => setTab('products')}
          style={{ ...styles.tab, ...(tab === 'products' ? styles.tabActive : {}) }}
        >
          Products
        </button>
        <button
          onClick={() => setTab('orders')}
          style={{ ...styles.tab, ...(tab === 'orders' ? styles.tabActive : {}) }}
        >
          Orders
        </button>
      </div>

      {tab === 'products' ? <AdminProducts /> : <AdminOrders />}
    </div>
  );
};

const styles = {
  tabs: {
    display: 'flex',
    gap: 4,
    borderBottom: '1px solid var(--color-line)',
    marginBottom: 28,
  },
  tab: {
    padding: '10px 18px',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    fontSize: '0.92rem',
    fontWeight: 600,
    color: 'var(--color-ink-soft)',
  },
  tabActive: {
    color: 'var(--color-ink)',
    borderBottomColor: 'var(--color-accent)',
  },
};

export default AdminDashboardPage;
