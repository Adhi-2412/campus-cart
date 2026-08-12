import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = () => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    API.get('/products', { params }).then(res => setProducts(res.data)).catch(() => {});
  };

  useEffect(() => {
    fetchProducts();
    API.get('/products/meta/categories').then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [category]);

  return (
    <div className="container">
      <h1 className="page-title">All Products</h1>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && fetchProducts()}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button className="btn btn-primary" onClick={fetchProducts}>Search</button>
      </div>

      <div className="product-grid">
        {products.map(p => (
          <Link to={`/products/${p.id}`} key={p.id} className="product-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src={p.image_url} alt={p.name} />
            <div className="info">
              <h3>{p.name}</h3>
              <div>
                <span className="price">₹{p.price}</span>
                <span className="mrp">₹{p.mrp}</span>
              </div>
              <span className="category">{p.category}</span>
              <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '4px' }}>{p.store_name}</p>
            </div>
          </Link>
        ))}
      </div>

      {products.length === 0 && (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try a different search or make sure the backend is running.</p>
        </div>
      )}
    </div>
  );
}
