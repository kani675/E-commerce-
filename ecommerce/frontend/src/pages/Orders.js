import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const STATUS_COLOR = { pending: '#f59e0b', processing: '#3b82f6', shipped: '#8b5cf6', delivered: '#10b981', cancelled: '#ef4444' };

export default function Orders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();

  useEffect(() => {
    api.get('/orders/my')
      .then(setOrders).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading orders…</div>;

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <div className="empty">
          <p>You have no orders yet.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(o => (
            <div className="order-card" key={o._id} onClick={() => navigate(`/orders/${o._id}`)}>
              <div className="order-meta">
                <span className="order-id">#{o._id.slice(-8).toUpperCase()}</span>
                <span className="order-date">{new Date(o.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="order-items-preview">
                {o.items.slice(0, 2).map(i => <span key={i._id}>{i.name} × {i.quantity}</span>)}
                {o.items.length > 2 && <span>+{o.items.length - 2} more</span>}
              </div>
              <div className="order-footer">
                <strong>₹{o.totalAmount.toLocaleString()}</strong>
                <span className="status-badge" style={{ background: STATUS_COLOR[o.status] }}>
                  {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
