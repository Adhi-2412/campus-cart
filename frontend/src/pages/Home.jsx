import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../api';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/products').then(res => setProducts(res.data.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to CampusCart</h1>
        <p>Your one-stop online shopping portal for campus essentials</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-block' }}>
          Start Shopping
        </Link>
      </div>

      <h2 className="page-title">Featured Products</h2>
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
            </div>
          </Link>
        ))}
      </div>

      {products.length === 0 && (
        <div className="empty-state">
          <h3>No products yet</h3>
          <p>Start the backend and seed the database to see products here.</p>
        </div>
      )}
    </div>
  );
}
