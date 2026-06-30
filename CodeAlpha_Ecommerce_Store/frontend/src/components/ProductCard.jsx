import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const outOfStock = product.countInStock === 0;

  return (
    <Link to={`/product/${product._id}`} className="card" style={styles.card}>
      <div style={styles.imageWrap}>
        <img src={product.image} alt={product.name} style={styles.image} />
        {outOfStock && <span style={styles.outOfStockTag}>Out of stock</span>}
      </div>
      <div style={styles.body}>
        <p style={styles.category}>{product.category}</p>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

const styles = {
  card: {
    display: 'block',
    overflow: 'hidden',
    transition: 'box-shadow 0.15s ease, transform 0.15s ease',
  },
  imageWrap: {
    position: 'relative',
    aspectRatio: '1 / 1',
    background: '#F0EBE2',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  outOfStockTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    background: 'var(--color-ink)',
    color: '#fff',
    fontSize: '0.7rem',
    fontWeight: 700,
    padding: '3px 9px',
    borderRadius: 100,
  },
  body: {
    padding: '14px 16px 18px',
  },
  category: {
    fontSize: '0.72rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    color: 'var(--color-ink-soft)',
    margin: '0 0 4px',
  },
  name: {
    fontSize: '1.02rem',
    fontWeight: 600,
    margin: '0 0 6px',
  },
  price: {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--color-accent-dark)',
    margin: 0,
  },
};

export default ProductCard;
