import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [addr, setAddr] = useState({ street: '', city: '', state: '', zip: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  if (!user) { navigate('/login'); return null; }
  if (cartItems.length === 0) { navigate('/cart'); return null; }

  const handle = (e) => setAddr({ ...addr, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const order = await api.post('/orders', {
        items: cartItems.map(i => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: addr,
        paymentMethod: 'COD',
      });
      clearCart();
      navigate(`/orders/${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      {error && <div className="alert error">{error}</div>}
      <div className="checkout-layout">
        <div className="checkout-form">
          <h3>Shipping Address</h3>
          <form onSubmit={submit}>
            <label>Street Address</label>
            <input name="street" value={addr.street} onChange={handle} placeholder="123 Main Street" required />
            <div className="form-row">
              <div>
                <label>City</label>
                <input name="city" value={addr.city} onChange={handle} placeholder="Chennai" required />
              </div>
              <div>
                <label>State</label>
                <input name="state" value={addr.state} onChange={handle} placeholder="Tamil Nadu" required />
              </div>
            </div>
            <label>ZIP / PIN Code</label>
            <input name="zip" value={addr.zip} onChange={handle} placeholder="600001" required />

            <div className="payment-section">
              <h3>Payment</h3>
              <label className="radio-opt">
                <input type="radio" checked readOnly /> 💵 Cash on Delivery (COD)
              </label>
            </div>

            <button className="btn-primary full" type="submit" disabled={loading}>
              {loading ? 'Placing Order…' : `Place Order — ₹${totalPrice.toLocaleString()}`}
            </button>
          </form>
        </div>

        <div className="order-preview">
          <h3>Items ({cartItems.length})</h3>
          {cartItems.map(i => (
            <div className="preview-row" key={i._id}>
              <span>{i.name} × {i.quantity}</span>
              <span>₹{(i.price * i.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr />
          <div className="preview-row total">
            <strong>Total</strong>
            <strong>₹{totalPrice.toLocaleString()}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
