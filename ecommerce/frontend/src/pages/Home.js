import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-text">
          <h1>Your One-Stop <span className="accent">Online Store</span></h1>
          <p>Discover thousands of products — electronics, clothing, books, and more. Fast delivery, easy returns.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>Shop Now →</button>
        </div>
        <div className="hero-icon">🛒</div>
      </section>

      <section className="features">
        {[
          { icon: '🚚', title: 'Fast Delivery', desc: 'Orders delivered within 2–3 business days.' },
          { icon: '🔒', title: 'Secure Payments', desc: 'Your payment info is always protected.' },
          { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free return policy.' },
          { icon: '💬', title: '24/7 Support', desc: 'Our team is ready to help anytime.' },
        ].map(f => (
          <div className="feature-card" key={f.title}>
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="cta">
        <h2>Ready to start shopping?</h2>
        <button className="btn-primary" onClick={() => navigate('/products')}>Browse Products</button>
      </section>
    </div>
  );
}
