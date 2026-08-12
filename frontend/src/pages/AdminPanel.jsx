import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', mrp: '', category: 'Electronics', stock: '', image_url: '' });
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/'); return; }
    loadOrders();
    loadProducts();
  }, [user]);

  const loadOrders = () => API.get('/orders/all').then(res => setOrders(res.data)).catch(() => {});
  const loadProducts = () => API.get('/products').then(res => setProducts(res.data)).catch(() => {});

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}/status`, { status });
    loadOrders();
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await API.post('/products', { ...newProduct, store_id: 1, price: Number(newProduct.price), mrp: Number(newProduct.mrp), stock: Number(newProduct.stock) });
      setMsg('Product added!');
      setNewProduct({ name: '', description: '', price: '', mrp: '', category: 'Electronics', stock: '', image_url: '' });
      loadProducts();
    } catch {
      setMsg('Failed to add product');
    }
  };

  const deleteProduct = async (id) => {
    if (confirm('Delete this product?')) {
      await API.delete(`/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Admin Panel</h1>
      {msg && <div className="success-msg">{msg}</div>}

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <button className={`btn ${tab === 'orders' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('orders')}>Orders</button>
        <button className={`btn ${tab === 'products' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('products')}>Products</button>
        <button className={`btn ${tab === 'add' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('add')}>Add Product</button>
      </div>

      {tab === 'orders' && (
        <div>
          {orders.length === 0 ? <p>No orders yet.</p> : orders.map(o => (
            <div className="order-card" key={o.id}>
              <strong>Order #{o.id}</strong> - {o.customer_name} ({o.customer_email})
              <span className={`status status-${o.status}`} style={{ marginLeft: '8px' }}>{o.status}</span>
              <p>Total: ₹{o.total_amount} | {o.delivery_address}</p>
              <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)} style={{ padding: '4px 8px', marginTop: '4px' }}>
                <option value="placed">Placed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          ))}
        </div>
      )}

      {tab === 'products' && (
        <table className="cart-table">
          <thead>
            <tr><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th></th></tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
                <td>{p.category}</td>
                <td><button className="btn btn-danger" style={{ padding: '4px 10px' }} onClick={() => deleteProduct(p.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'add' && (
        <div className="form-box" style={{ maxWidth: '500px', margin: '0' }}>
          <h2>Add New Product</h2>
          <form onSubmit={addProduct}>
            <div className="form-group"><label>Name</label><input value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required /></div>
            <div className="form-group"><label>Description</label><textarea value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} required /></div>
            <div className="form-group"><label>Price (₹)</label><input type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required /></div>
            <div className="form-group"><label>MRP (₹)</label><input type="number" value={newProduct.mrp} onChange={e => setNewProduct({ ...newProduct, mrp: e.target.value })} required /></div>
            <div className="form-group"><label>Category</label>
              <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                <option>Electronics</option><option>Accessories</option><option>Stationery</option><option>Books</option>
              </select>
            </div>
            <div className="form-group"><label>Stock</label><input type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} required /></div>
            <div className="form-group"><label>Image URL (optional)</label><input value={newProduct.image_url} onChange={e => setNewProduct({ ...newProduct, image_url: e.target.value })} placeholder="https://..." /></div>
            <button type="submit" className="btn btn-success">Add Product</button>
          </form>
        </div>
      )}
    </div>
  );
}
