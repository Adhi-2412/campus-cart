import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Campus<span>Cart</span></Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Shop</Link>
        {user ? (
          <>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">My Orders</Link>
            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <span style={{ fontSize: '0.85rem' }}>Hi, {user.name}</span>
            <button className="btn btn-danger" onClick={logout} style={{ padding: '6px 12px' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
