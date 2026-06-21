import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from '../components/ProductCard';
import { api } from '../utils/api';

const CATS = ['All','Electronics','Clothing','Books','Home','Sports','Beauty'];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('All');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      let q = '/products?';
      if (search)           q += `search=${search}&`;
      if (category !== 'All') q += `category=${category}`;
      setProducts(await api.get(q));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [search, category]);

  useEffect(() => {
    const t = setTimeout(fetchProducts, 300);
    return () => clearTimeout(t);
  }, [fetchProducts]);

  return (
    <div className="products-page">
      <div className="page-header">
        <h2>All Products</h2>
        <input className="search-box" type="text" placeholder="🔍 Search products…"
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="cat-tabs">
        {CATS.map(c => (
          <button key={c} className={`cat-tab ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      {loading
        ? <div className="loading">Loading products…</div>
        : products.length === 0
          ? <div className="empty">No products found.</div>
          : <div className="products-grid">{products.map(p => <ProductCard key={p._id} product={p} />)}</div>
      }
    </div>
  );
}
