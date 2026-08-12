import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    API.get('/orders/my').then(res => setOrders(res.data)).catch(() => {});
  }, [user]);

  if (orders.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">My Orders</h1>
      {orders.map(order => (
        <div className="order-card" key={order.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <strong>Order #{order.id}</strong>
            <span className={`status status-${order.status}`}>{order.status.toUpperCase()}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
            {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            {' | '}Payment: {order.payment_method === 'cod' ? 'Cash on Delivery' : 'Online'}
          </p>
          <p style={{ fontSize: '0.9rem' }}>Deliver to: {order.delivery_name}, {order.delivery_address}</p>
          <div style={{ marginTop: '8px' }}>
            {order.items?.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.9rem', marginBottom: '4px' }}>
                <img src={item.image_url} alt="" style={{ width: '40px', height: '30px', objectFit: 'cover', borderRadius: '3px' }} />
                <span>{item.name} x {item.quantity}</span>
                <span style={{ color: '#6b7280' }}>₹{item.price}</span>
              </div>
            ))}
          </div>
          <p style={{ fontWeight: 'bold', marginTop: '8px', color: '#16a34a' }}>Total: ₹{order.total_amount}</p>
        </div>
      ))}
    </div>
  );
}
