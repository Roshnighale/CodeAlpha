import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(redirect);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: 440 }}>
      <p className="eyebrow">Welcome back</p>
      <h1 style={{ margin: '8px 0 28px' }}>Sign in</h1>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p style={{ marginTop: 20, fontSize: '0.9rem', color: 'var(--color-ink-soft)' }}>
        New here?{' '}
        <Link to="/register" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
          Create an account
        </Link>
      </p>

      <div style={{ marginTop: 28, padding: 14, background: 'var(--color-accent-soft)', borderRadius: 8, fontSize: '0.82rem' }}>
        <strong>Demo accounts</strong> (after running the seed script):<br />
        Admin: admin@codealpha.test / admin123<br />
        User: user@codealpha.test / user1234
      </div>
    </div>
  );
};

export default LoginPage;
