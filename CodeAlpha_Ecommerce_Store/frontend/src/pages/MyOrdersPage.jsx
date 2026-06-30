import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const statusClass = {
  Pending: 'badge-pending',
  Processing: 'badge-processing',
  Shipped: 'badge-shipped',
  Delivered: 'badge-delivered',
  Cancelled: 'badge-cancelled',
};

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Could not load orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="container"><div className="spinner" /></div>;

  return (
    <div className="container" style={{ padding: '40px 24px 64px' }}>
      <h1 style={{ marginBottom: 28 }}>My orders</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {orders.length === 0 ? (
        <div>
          <p style={{ color: 'var(--color-ink-soft)', marginBottom: 20 }}>
            You haven't placed any orders yet.
          </p>
          <Link to="/" className="btn btn-primary">Browse products</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="card" style={styles.row}>
              <div>
                <p style={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
                <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <p style={styles.items}>{order.orderItems.length} item(s)</p>
              <span className={`badge ${statusClass[order.status]}`}>{order.status}</span>
              <p style={styles.total}>${order.totalPrice.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  row: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 20px',
    gap: 16,
  },
  orderId: {
    fontWeight: 600,
    margin: 0,
    fontSize: '0.92rem',
  },
  date: {
    fontSize: '0.8rem',
    color: 'var(--color-ink-soft)',
    margin: '2px 0 0',
  },
  items: {
    fontSize: '0.88rem',
    color: 'var(--color-ink-soft)',
    margin: 0,
  },
  total: {
    fontWeight: 700,
    margin: 0,
    minWidth: 70,
    textAlign: 'right',
  },
};

export default MyOrdersPage;
