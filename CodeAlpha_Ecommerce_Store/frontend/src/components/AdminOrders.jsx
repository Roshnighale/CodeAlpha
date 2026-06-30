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

const statusOptions = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (err) {
      setError('Could not load orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status } : o)));
    } catch (err) {
      setError('Could not update order status.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="spinner" />;

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}
      <h3 style={{ marginBottom: 16 }}>{orders.length} order(s)</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {orders.map((order) => (
          <div key={order._id} className="card" style={styles.row}>
            <div style={{ flex: 1 }}>
              <Link to={`/orders/${order._id}`} style={styles.orderId}>
                #{order._id.slice(-8).toUpperCase()}
              </Link>
              <p style={styles.customer}>{order.user?.name} · {order.user?.email}</p>
            </div>
            <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString()}</p>
            <p style={styles.total}>${order.totalPrice.toFixed(2)}</p>
            <span className={`badge ${statusClass[order.status]}`}>{order.status}</span>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
              className="input"
              style={{ width: 140 }}
              disabled={updatingId === order._id}
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '14px 16px',
  },
  orderId: {
    fontWeight: 700,
    fontSize: '0.9rem',
    color: 'var(--color-accent)',
  },
  customer: {
    fontSize: '0.82rem',
    color: 'var(--color-ink-soft)',
    margin: '2px 0 0',
  },
  date: {
    fontSize: '0.85rem',
    color: 'var(--color-ink-soft)',
    minWidth: 90,
  },
  total: {
    fontWeight: 700,
    minWidth: 70,
  },
};

export default AdminOrders;
