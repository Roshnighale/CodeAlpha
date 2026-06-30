import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const { cartItems, updateQty, removeFromCart, subtotal } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 10;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!userInfo) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: 12 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--color-ink-soft)', marginBottom: 24 }}>
          Add something you like — it'll show up here.
        </p>
        <Link to="/" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 64px' }}>
      <h1 style={{ marginBottom: 28 }}>Your cart</h1>

      <div style={styles.layout}>
        <div>
          {cartItems.map((item) => (
            <div key={item.product} className="card" style={styles.itemRow}>
              <img src={item.image} alt={item.name} style={styles.itemImage} />
              <div style={{ flex: 1 }}>
                <Link to={`/product/${item.product}`} style={styles.itemName}>
                  {item.name}
                </Link>
                <p style={styles.itemPrice}>${item.price.toFixed(2)}</p>
              </div>
              <select
                value={item.qty}
                onChange={(e) => updateQty(item.product, Number(e.target.value))}
                className="input"
                style={{ width: 80 }}
              >
                {[...Array(item.countInStock || 10).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <p style={styles.lineTotal}>${(item.price * item.qty).toFixed(2)}</p>
              <button
                onClick={() => removeFromCart(item.product)}
                className="btn btn-danger btn-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="card" style={styles.summary}>
          <h3 style={{ marginBottom: 18 }}>Order summary</h3>
          <div style={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div style={{ ...styles.summaryRow, ...styles.summaryTotal }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: 32,
    alignItems: 'start',
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    marginBottom: 12,
  },
  itemImage: {
    width: 64,
    height: 64,
    objectFit: 'cover',
    borderRadius: 6,
    background: '#F0EBE2',
  },
  itemName: {
    fontWeight: 600,
    fontSize: '0.95rem',
  },
  itemPrice: {
    color: 'var(--color-ink-soft)',
    fontSize: '0.85rem',
    margin: '4px 0 0',
  },
  lineTotal: {
    fontWeight: 700,
    width: 70,
    textAlign: 'right',
  },
  summary: {
    padding: 24,
    position: 'sticky',
    top: 90,
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.92rem',
    color: 'var(--color-ink-soft)',
    marginBottom: 12,
  },
  summaryTotal: {
    fontWeight: 700,
    fontSize: '1.05rem',
    color: 'var(--color-ink)',
    borderTop: '1px solid var(--color-line)',
    paddingTop: 14,
    marginTop: 4,
  },
};

export default CartPage;
