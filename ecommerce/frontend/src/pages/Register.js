import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

export default function Register() {
  const [form, setForm]     = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { login }   = useAuth();
  const navigate    = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const data = await api.post('/auth/register', form);
      login(data);
      navigate('/products');
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-sub">Join ShopEasy today</p>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit}>
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handle} placeholder="John Doe" required />
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required />
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handle} placeholder="At least 6 characters" required />
          <label>Role</label>
          <select name="role" value={form.role} onChange={handle}>
            <option value="user">Customer</option>
            <option value="admin">Admin</option>
          </select>
          <button className="btn-primary full" type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link">Have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}
