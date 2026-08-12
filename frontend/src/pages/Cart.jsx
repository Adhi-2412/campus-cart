import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ delivery_name: '', delivery_address: '', delivery_phone: '', payment_method: 'cod' });
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchCart = () => {
    API.get('/cart').then(res => setCart(res.data)).catch(() => {});
  };

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchCart();
    if (user.name) setForm(f => ({ ...f, delivery_name: user.name }));
  }, [user]);

  const updateQty = async (productId, qty) => {
    await API.put(`/cart/${productId}`, { quantity: qty });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await API.delete(`/cart/${productId}`);
    fetchCart();
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/orders', form);
      setMsg(`Order #${res.data.orderId} placed! Total: ₹${res.data.total}`);
      setTimeout(() => navigate('/orders'), 2000);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Order failed');
    }
  };

  if (cart.items.length === 0 && !msg) {
    return (
      <div className="container">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '12px', display: 'inline-block' }}>Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Shopping Cart</h1>
      {msg && <div className="success-msg">{msg}</div>}

      {!checkout ? (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map(item => (
                <tr key={item.product_id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={item.image_url} alt={item.name} />
                      {item.name}
                    </div>
                  </td>
                  <td>₹{item.price}</td>
                  <td>
                    <button className="btn btn-outline" style={{ padding: '2px 8px' }} onClick={() => updateQty(item.product_id, item.quantity - 1)}>-</button>
                    {' '}{item.quantity}{' '}
                    <button className="btn btn-outline" style={{ padding: '2px 8px' }} onClick={() => updateQty(item.product_id, item.quantity + 1)}>+</button>
                  </td>
                  <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                  <td><button className="btn btn-danger" style={{ padding: '4px 10px' }} onClick={() => removeItem(item.product_id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary">
            <p className="total">Total: ₹{cart.total.toFixed(2)}</p>
            <button className="btn btn-success" style={{ marginTop: '12px', padding: '12px 32px' }} onClick={() => setCheckout(true)}>
              Proceed to Checkout
            </button>
          </div>
        </>
      ) : (
        <div className="form-box" style={{ maxWidth: '500px' }}>
          <h2>Delivery Details</h2>
          <form onSubmit={placeOrder}>
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.delivery_name} onChange={e => setForm({ ...form, delivery_name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea rows={3} value={form.delivery_address} onChange={e => setForm({ ...form, delivery_address: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input value={form.delivery_phone} onChange={e => setForm({ ...form, delivery_phone: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select value={form.payment_method} onChange={e => setForm({ ...form, payment_method: e.target.value })}>
                <option value="cod">Cash on Delivery</option>
                <option value="online">Online Payment (Coming Soon)</option>
              </select>
            </div>
            <p style={{ fontWeight: 'bold', marginBottom: '12px' }}>Order Total: ₹{cart.total.toFixed(2)}</p>
            <button type="submit" className="btn btn-success">Place Order</button>
            <button type="button" className="btn btn-outline" style={{ marginLeft: '8px' }} onClick={() => setCheckout(false)}>Back</button>
          </form>
        </div>
      )}
    </div>
  );
}
