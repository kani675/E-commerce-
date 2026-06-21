import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate      = useNavigate();

  return (
    <div className="product-card">
      <div className="product-img" onClick={() => navigate(`/products/${product._id}`)}>
        {product.image
          ? <img src={product.image} alt={product.name} />
          : <div className="img-placeholder">📦</div>}
        <span className="cat-tag">{product.category}</span>
      </div>
      <div className="product-body">
        <h3 onClick={() => navigate(`/products/${product._id}`)}>{product.name}</h3>
        <p className="product-desc">{product.description.slice(0, 70)}…</p>
        <div className="product-footer">
          <span className="price">₹{product.price.toLocaleString()}</span>
          <span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
            {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
          </span>
        </div>
        <button
          className={`btn-cart ${product.stock === 0 ? 'disabled' : ''}`}
          disabled={product.stock === 0}
          onClick={() => addToCart(product)}
        >
          {product.stock > 0 ? '+ Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
}
