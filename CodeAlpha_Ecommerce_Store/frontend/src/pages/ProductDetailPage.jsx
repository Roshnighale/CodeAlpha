import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div className="container"><div className="spinner" /></div>;
  if (error) return <div className="container" style={{ padding: 40 }}><div className="alert alert-error">{error}</div></div>;
  if (!product) return null;

  return (
    <div className="container" style={{ padding: '40px 24px 64px' }}>
      <Link to="/" style={styles.backLink}>← Back to shop</Link>

      <div style={styles.grid}>
        <div style={styles.imageWrap}>
          <img src={product.image} alt={product.name} style={styles.image} />
        </div>

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1 style={styles.title}>{product.name}</h1>
          <p style={styles.price}>${product.price.toFixed(2)}</p>
          <p style={styles.description}>{product.description}</p>

          <div style={styles.stockRow}>
            {product.countInStock > 0 ? (
              <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                ✓ In stock ({product.countInStock} available)
              </span>
            ) : (
              <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>Out of stock</span>
            )}
          </div>

          {product.countInStock > 0 && (
            <div style={styles.actionRow}>
              <select
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="input"
                style={{ width: 90 }}
              >
                {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <button onClick={handleAddToCart} className="btn btn-primary">
                {added ? 'Added ✓' : 'Add to cart'}
              </button>
            </div>
          )}

          {added && (
            <p style={{ marginTop: 12, fontSize: '0.88rem' }}>
              <Link to="/cart" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
                View cart →
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  backLink: {
    display: 'inline-block',
    marginBottom: 24,
    fontSize: '0.88rem',
    color: 'var(--color-ink-soft)',
    fontWeight: 500,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 48,
  },
  imageWrap: {
    aspectRatio: '1 / 1',
    background: '#F0EBE2',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  title: {
    fontSize: '2rem',
    margin: '8px 0 14px',
  },
  price: {
    fontSize: '1.4rem',
    fontWeight: 700,
    color: 'var(--color-accent-dark)',
    margin: '0 0 18px',
  },
  description: {
    color: 'var(--color-ink-soft)',
    lineHeight: 1.7,
    marginBottom: 20,
  },
  stockRow: {
    marginBottom: 20,
    fontSize: '0.92rem',
  },
  actionRow: {
    display: 'flex',
    gap: 12,
  },
};

export default ProductDetailPage;
