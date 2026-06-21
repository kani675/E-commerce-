import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

export default function Login() {
  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { login }   = useAuth();
  const navigate    = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const data = await api.post('/auth/login', form);
      login(data);
      navigate(data.role === 'admin' ? '/admin' : '/products');
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="auth-sub">Sign in to your account</p>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit}>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required />
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handle} placeholder="••••••" required />
          <button className="btn-primary full" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Login'}
          </button>
        </form>
        <p className="auth-link">No account? <Link to="/register">Register</Link></p>
        <div className="demo-box">
          <small>🔑 Demo Admin: admin@shop.com / admin123</small><br/>
          <small>👤 Demo User: john@example.com / user123</small>
        </div>
      </div>
    </div>
  );
}
