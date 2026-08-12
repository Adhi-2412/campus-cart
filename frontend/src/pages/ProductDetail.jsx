import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/products/${id}`).then(res => setProduct(res.data)).catch(() => {});
  }, [id]);

  const addToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await API.post('/cart', { product_id: product.id, quantity: 1 });
      setMsg('Added to cart!');
      setTimeout(() => setMsg(''), 2000);
    } catch {
      setMsg('Failed to add to cart');
    }
  };

  if (!product) return <div className="container"><p>Loading...</p></div>;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', background: 'white', padding: '24px', borderRadius: '8px' }}>
        <img src={product.image_url} alt={product.name} style={{ width: '350px', maxWidth: '100%', borderRadius: '8px' }} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>{product.name}</h1>
          <span className="category">{product.category}</span>
          <p style={{ margin: '16px 0', color: '#4b5563' }}>{product.description}</p>
          <div style={{ marginBottom: '8px' }}>
            <span className="price" style={{ fontSize: '1.5rem' }}>₹{product.price}</span>
            <span className="mrp">₹{product.mrp}</span>
            <span style={{ color: '#16a34a', marginLeft: '8px', fontSize: '0.9rem' }}>{discount}% off</span>
          </div>
          <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Sold by: {product.store_name}</p>
          <p style={{ fontSize: '0.9rem', color: product.stock > 0 ? '#16a34a' : '#dc2626' }}>
            {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </p>
          {msg && <div className="success-msg" style={{ marginTop: '12px' }}>{msg}</div>}
          <button
            className="btn btn-success"
            onClick={addToCart}
            disabled={product.stock <= 0}
            style={{ marginTop: '16px', padding: '12px 32px' }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
