import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../utils/api';

const statusClass = {
  Pending: 'badge-pending',
  Processing: 'badge-processing',
  Shipped: 'badge-shipped',
  Delivered: 'badge-delivered',
  Cancelled: 'badge-cancelled',
};

const OrderDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError('Could not load this order.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="container"><div className="spinner" /></div>;
  if (error) return <div className="container" style={{ padding: 40 }}><div className="alert alert-error">{error}</div></div>;
  if (!order) return null;

  return (
    <div className="container" style={{ padding: '40px 24px 64px', maxWidth: 760 }}>
      {location.state?.justPlaced && (
        <div className="alert alert-success">Order placed successfully — thank you!</div>
      )}

      <div style={styles.header}>
        <div>
          <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
          <p style={{ color: 'var(--color-ink-soft)', fontSize: '0.9rem', marginTop: 4 }}>
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <span className={`badge ${statusClass[order.status]}`}>{order.status}</span>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 14 }}>Shipping address</h3>
        <p style={{ color: 'var(--color-ink-soft)', lineHeight: 1.7 }}>
          {order.shippingAddress.street}<br />
          {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
          {order.shippingAddress.country}
        </p>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 14 }}>Items</h3>
        {order.orderItems.map((item) => (
          <div key={item.product} style={styles.itemRow}>
            <img src={item.image} alt={item.name} style={styles.itemImage} />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, margin: 0, fontSize: '0.92rem' }}>{item.name}</p>
              <p style={{ color: 'var(--color-ink-soft)', fontSize: '0.85rem', margin: '2px 0 0' }}>
                {item.qty} × ${item.price.toFixed(2)}
              </p>
            </div>
            <p style={{ fontWeight: 700, margin: 0 }}>${(item.qty * item.price).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 24 }}>
        <div style={styles.row}><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
        <div style={styles.row}><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
        <div style={{ ...styles.row, fontWeight: 700, fontSize: '1.05rem' }}><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
        <p style={{ marginTop: 12, fontSize: '0.85rem', color: 'var(--color-ink-soft)' }}>
          Payment: {order.paymentMethod} {order.isPaid && '· Paid'}
        </p>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '10px 0',
    borderBottom: '1px solid var(--color-line)',
  },
  itemImage: {
    width: 48,
    height: 48,
    objectFit: 'cover',
    borderRadius: 6,
    background: '#F0EBE2',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.92rem',
    color: 'var(--color-ink-soft)',
    marginBottom: 8,
  },
};

export default OrderDetailPage;
