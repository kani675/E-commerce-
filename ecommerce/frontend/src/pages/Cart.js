import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <div className="empty">
        <div style={{ fontSize: 60 }}>🛒</div>
        <p>Your cart is empty.</p>
        <button className="btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Your Cart ({cartItems.length} items)</h2>
        <button className="btn-text-danger" onClick={clearCart}>Clear All</button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => (
            <div className="cart-row" key={item._id}>
              <div className="cart-img">
                {item.image ? <img src={item.image} alt={item.name} /> : <span>📦</span>}
              </div>
              <div className="cart-info">
                <h4>{item.name}</h4>
                <span className="item-price">₹{item.price.toLocaleString()}</span>
              </div>
              <div className="qty-ctrl">
                <button onClick={() => updateQty(item._id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
              </div>
              <div className="item-total">₹{(item.price * item.quantity).toLocaleString()}</div>
              <button className="btn-remove" onClick={() => removeFromCart(item._id)}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <div className="summary-line"><span>Shipping</span><span className="green">Free</span></div>
          <div className="summary-line total"><span>Total</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <button className="btn-primary full" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
          <button className="btn-outline full" onClick={() => navigate('/products')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );
}
