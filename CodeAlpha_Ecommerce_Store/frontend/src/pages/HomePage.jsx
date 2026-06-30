import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');

  const activeCategory = searchParams.get('category') || '';

  useEffect(() => {
    api.get('/products/categories').then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (searchParams.get('keyword')) params.keyword = searchParams.get('keyword');
        if (searchParams.get('category')) params.category = searchParams.get('category');
        const { data } = await api.get('/products', { params });
        setProducts(data.products);
      } catch (err) {
        setError('Could not load products. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (keyword) next.set('keyword', keyword);
    else next.delete('keyword');
    setSearchParams(next);
  };

  const handleCategoryClick = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === activeCategory) next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  return (
    <div className="container" style={{ padding: '40px 24px 64px' }}>
      <section style={styles.hero}>
        <p className="eyebrow">Internship Project — Task 1</p>
        <h1 style={styles.heroTitle}>Goods worth getting.</h1>
        <p style={styles.heroSub}>
          Browse the catalog, add what you need, and check out — a full-stack store built
          with React, Express, and MongoDB.
        </p>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            className="input"
            placeholder="Search products…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ maxWidth: 360 }}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </section>

      {categories.length > 0 && (
        <div style={styles.categoryRow}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              style={{
                ...styles.categoryChip,
                ...(activeCategory === cat ? styles.categoryChipActive : {}),
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading && <div className="spinner" />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && products.length === 0 && (
        <p style={{ color: 'var(--color-ink-soft)', marginTop: 40 }}>
          No products found. Try a different search or category.
        </p>
      )}

      {!loading && !error && products.length > 0 && (
        <div style={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  hero: {
    maxWidth: 620,
    marginBottom: 36,
  },
  heroTitle: {
    fontSize: 'clamp(2.2rem, 4vw, 3rem)',
    margin: '10px 0 14px',
  },
  heroSub: {
    color: 'var(--color-ink-soft)',
    fontSize: '1.02rem',
    marginBottom: 24,
  },
  searchForm: {
    display: 'flex',
    gap: 10,
  },
  categoryRow: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 32,
  },
  categoryChip: {
    padding: '7px 16px',
    borderRadius: 100,
    border: '1px solid var(--color-line)',
    background: 'var(--color-surface)',
    fontSize: '0.85rem',
    fontWeight: 500,
    color: 'var(--color-ink-soft)',
  },
  categoryChipActive: {
    background: 'var(--color-ink)',
    borderColor: 'var(--color-ink)',
    color: '#fff',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
    gap: 20,
  },
};

export default HomePage;
