import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import './Orders.css';

export default function Orders() {
  const { authFetch } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    authFetch('/orders/my')
      .then(({ data }) => setOrders(data))
      .catch((err) => setError(err.response?.data?.message || err.message || 'Failed to load orders'))
      .finally(() => setLoading(false));
  }, [authFetch]);

  if (loading) return <p className="loading container">Loading...</p>;
  if (error) return <p className="error container">{error}</p>;

  return (
    <div className="container">
      <h1 className="page-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <p>No orders yet.</p>
          <Link to="/" className="btn" style={{ marginTop: '1rem' }}>
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <span className="order-id">#{order._id.slice(-6)}</span>
                <span className="order-date">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
                <span className="order-status">{order.status}</span>
              </div>
              <div className="order-items">
                {order.items.map((item, i) => (
                  <p key={i}>
                    {item.name} x{item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                  </p>
                ))}
              </div>
              <p className="order-total">Total: ${order.total.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
