import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

const STATUS_OPTIONS = ['pending','processing','shipped','delivered','cancelled'];

export default function AdminDashboard() {
  const [tab, setTab]           = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState({ name:'', description:'', price:'', category:'Electronics', stock:'', image:'' });
  const [editId, setEditId]     = useState(null);
  const [msg, setMsg]           = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [p, o] = await Promise.all([api.get('/products'), api.get('/orders')]);
      setProducts(p); setOrders(o);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const saveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (editId) { await api.put(`/products/${editId}`, payload); flash('Product updated!'); }
      else        { await api.post('/products', payload); flash('Product added!'); }
      setForm({ name:'', description:'', price:'', category:'Electronics', stock:'', image:'' });
      setEditId(null);
      load();
    } catch (err) { flash('Error: ' + err.message); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); flash('Deleted.'); load(); }
    catch (err) { flash('Error: ' + err.message); }
  };

  const startEdit = (p) => {
    setForm({ name: p.name, description: p.description, price: p.price, category: p.category, stock: p.stock, image: p.image || '' });
    setEditId(p._id);
    window.scrollTo(0, 0);
  };

  const updateOrderStatus = async (id, status) => {
    try { await api.put(`/orders/${id}/status`, { status }); flash('Status updated!'); load(); }
    catch (err) { flash('Error: ' + err.message); }
  };

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div className="admin-page">
      <h2>⚙ Admin Dashboard</h2>

      {msg && <div className="alert success">{msg}</div>}

      <div className="stats-row">
        <div className="stat-card"><span>{products.length}</span><label>Products</label></div>
        <div className="stat-card"><span>{orders.length}</span><label>Orders</label></div>
        <div className="stat-card"><span>₹{totalRevenue.toLocaleString()}</span><label>Revenue</label></div>
        <div className="stat-card"><span>{orders.filter(o => o.status === 'pending').length}</span><label>Pending</label></div>
      </div>

      <div className="admin-tabs">
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>Products</button>
        <button className={tab === 'orders'   ? 'active' : ''} onClick={() => setTab('orders')}>Orders</button>
      </div>

      {tab === 'products' && (
        <div className="admin-products">
          <div className="admin-form-card">
            <h3>{editId ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={saveProduct}>
              <div className="form-row">
                <div>
                  <label>Name</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div>
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    {['Electronics','Clothing','Books','Home','Sports','Beauty'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <label>Description</label>
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={2} required />
              <div className="form-row">
                <div>
                  <label>Price (₹)</label>
                  <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} min="0" required />
                </div>
                <div>
                  <label>Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} min="0" required />
                </div>
              </div>
              <label>Image URL (optional)</label>
              <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." />
              <div className="form-actions">
                <button className="btn-primary" type="submit">{editId ? 'Update' : 'Add Product'}</button>
                {editId && <button className="btn-outline" type="button" onClick={() => { setEditId(null); setForm({ name:'', description:'', price:'', category:'Electronics', stock:'', image:'' }); }}>Cancel</button>}
              </div>
            </form>
          </div>

          {loading ? <div className="loading">Loading…</div> : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id}>
                      <td>{p.name}</td>
                      <td><span className="cat-tag">{p.category}</span></td>
                      <td>₹{p.price.toLocaleString()}</td>
                      <td><span className={p.stock > 0 ? 'in-stock' : 'out-stock'}>{p.stock}</span></td>
                      <td>
                        <button className="btn-sm edit" onClick={() => startEdit(p)}>Edit</button>
                        <button className="btn-sm del" onClick={() => deleteProduct(p._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'orders' && (
        <div className="admin-orders">
          {loading ? <div className="loading">Loading…</div> : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o._id}>
                      <td>#{o._id.slice(-8).toUpperCase()}</td>
                      <td>{o.user?.name || '—'}<br/><small>{o.user?.email}</small></td>
                      <td>{o.items.length} item(s)</td>
                      <td>₹{o.totalAmount.toLocaleString()}</td>
                      <td>
                        <select
                          value={o.status}
                          onChange={e => updateOrderStatus(o._id, e.target.value)}
                          className={`status-select ${o.status}`}
                        >
                          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
