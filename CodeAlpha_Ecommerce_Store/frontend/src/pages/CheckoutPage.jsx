import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../utils/api';

const CheckoutPage = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({ street: '', city: '', postalCode: '', country: '' });
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setPlacing(true);
    try {
      const { data } = await api.post('/orders', {
        orderItems: cartItems.map((item) => ({ product: item.product, qty: item.qty })),
        shippingAddress: address,
      });
      clearCart();
      navigate(`/orders/${data._id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container" style={{ padding: '40px 24px 64px', maxWidth: 700 }}>
      <p className="eyebrow">Mock checkout</p>
      <h1 style={{ margin: '8px 0 8px' }}>Checkout</h1>
      <p style={{ color: 'var(--color-ink-soft)', marginBottom: 28, fontSize: '0.9rem' }}>
        This is a demo store — no real payment is processed. Placing an order marks it paid
        automatically.
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handlePlaceOrder} className="card" style={{ padding: 28 }}>
        <h3 style={{ marginBottom: 18 }}>Shipping address</h3>
        <div className="form-group">
          <label htmlFor="street">Street address</label>
          <input id="street" name="street" className="input" value={address.street} onChange={handleChange} required />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input id="city" name="city" className="input" value={address.city} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="postalCode">Postal code</label>
            <input id="postalCode" name="postalCode" className="input" value={address.postalCode} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="country">Country</label>
          <input id="country" name="country" className="input" value={address.country} onChange={handleChange} required />
        </div>

        <div style={{ borderTop: '1px solid var(--color-line)', paddingTop: 18, marginTop: 8 }}>
          <div style={styles.row}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div style={styles.row}><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div style={{ ...styles.row, fontWeight: 700, fontSize: '1.05rem' }}><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} disabled={placing}>
          {placing ? 'Placing order…' : `Place order — $${total.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
};

const styles = {
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.92rem',
    color: 'var(--color-ink-soft)',
    marginBottom: 8,
  },
};

export default CheckoutPage;
