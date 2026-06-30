import { useState, useEffect } from 'react';
import api from '../utils/api';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: '',
  countInStock: '',
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products', { params: { page: 1 } });
      setProducts(data.products);
    } catch (err) {
      setError('Could not load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      countInStock: product.countInStock,
    });
    setEditingId(product._id);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        countInStock: Number(form.countInStock),
      };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products', payload);
      }
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError('Could not delete product.');
    }
  };

  return (
    <div>
      <div style={styles.toolbar}>
        <h3 style={{ margin: 0 }}>{products.length} product(s)</h3>
        <button onClick={openCreateForm} className="btn btn-primary btn-sm">
          + Add product
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="card" style={styles.form}>
          <h3 style={{ marginBottom: 16 }}>{editingId ? 'Edit product' : 'New product'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" className="input" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input id="category" name="category" className="input" value={form.category} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input id="description" name="description" className="input" value={form.description} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="price">Price ($)</label>
              <input id="price" name="price" type="number" step="0.01" min="0" className="input" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="countInStock">Stock count</label>
              <input id="countInStock" name="countInStock" type="number" min="0" className="input" value={form.countInStock} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="image">Image URL</label>
            <input id="image" name="image" className="input" value={form.image} onChange={handleChange} placeholder="https://…" />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save product'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-outline">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="spinner" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {products.map((product) => (
            <div key={product._id} className="card" style={styles.row}>
              <img src={product.image} alt={product.name} style={styles.thumb} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, margin: 0, fontSize: '0.92rem' }}>{product.name}</p>
                <p style={{ color: 'var(--color-ink-soft)', fontSize: '0.82rem', margin: '2px 0 0' }}>
                  {product.category} · {product.countInStock} in stock
                </p>
              </div>
              <p style={{ fontWeight: 700, margin: 0 }}>${product.price.toFixed(2)}</p>
              <button onClick={() => openEditForm(product)} className="btn btn-outline btn-sm">
                Edit
              </button>
              <button onClick={() => handleDelete(product._id)} className="btn btn-danger btn-sm">
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  form: {
    padding: 24,
    marginBottom: 24,
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '12px 16px',
  },
  thumb: {
    width: 44,
    height: 44,
    objectFit: 'cover',
    borderRadius: 6,
    background: '#F0EBE2',
  },
};

export default AdminProducts;
