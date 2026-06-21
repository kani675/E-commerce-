import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

const STEPS = ['pending','processing','shipped','delivered'];
const STATUS_COLOR = { pending: '#f59e0b', processing: '#3b82f6', shipped: '#8b5cf6', delivered: '#10b981', cancelled: '#ef4444' };

export default function OrderDetail() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(setOrder).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Loading…</div>;
  if (!order)  return <div className="empty">Order not found.</div>;

  const stepIdx = STEPS.indexOf(order.status);

  return (
    <div className="order-detail-page">
      <button className="btn-back" onClick={() => navigate('/orders')}>← My Orders</button>
      <div className="order-detail-header">
        <h2>Order #{order._id.slice(-8).toUpperCase()}</h2>
        <span className="status-badge" style={{ background: STATUS_COLOR[order.status] }}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>
      <p className="order-placed">Placed on {new Date(order.createdAt).toLocaleString()}</p>

      {order.status !== 'cancelled' && (
        <div className="tracker">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`tracker-step ${i <= stepIdx ? 'done' : ''}`}>
                <div className="step-dot">{i <= stepIdx ? '✓' : i + 1}</div>
                <span>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`tracker-line ${i < stepIdx ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>
      )}

      <div className="order-detail-layout">
        <div className="order-items-section">
          <h3>Items</h3>
          {order.items.map(i => (
            <div className="order-item-row" key={i._id}>
              <span className="item-dot">📦</span>
              <span className="item-name">{i.name}</span>
              <span>× {i.quantity}</span>
              <span>₹{(i.price * i.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="order-total-row">
            <strong>Total</strong>
            <strong>₹{order.totalAmount.toLocaleString()}</strong>
          </div>
        </div>

        <div className="order-address-section">
          <h3>Shipping Address</h3>
          <p>{order.shippingAddress.street}</p>
          <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
          <p>PIN: {order.shippingAddress.zip}</p>
          <h3 style={{ marginTop: 16 }}>Payment</h3>
          <p>{order.paymentMethod}</p>
        </div>
      </div>
    </div>
  );
}
