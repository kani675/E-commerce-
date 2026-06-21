import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty]         = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded]     = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(setProduct).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div className="loading">Loading…</div>;
  if (!product) return <div className="empty">Product not found.</div>;

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-card">
        <div className="detail-img">
          {product.image
            ? <img src={product.image} alt={product.name} />
            : <div className="img-lg">📦</div>}
        </div>
        <div className="detail-info">
          <span className="cat-tag">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-price">₹{product.price.toLocaleString()}</div>
          <div className={`stock-status ${product.stock > 0 ? 'green' : 'red'}`}>
            {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
          </div>
          {product.stock > 0 && (
            <div className="qty-row">
              <span>Qty:</span>
              <div className="qty-ctrl">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>
          )}
          <div className="detail-actions">
            <button className="btn-primary" disabled={product.stock === 0} onClick={handleAdd}>
              {added ? '✓ Added!' : 'Add to Cart'}
            </button>
            <button className="btn-secondary" onClick={() => { addToCart(product, qty); navigate('/cart'); }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
