import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Checkout.css';

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const { user, authFetch } = useAuth();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState(null);

  if (items.length === 0 && !orderId) {
    return (
      <div className="container">
        <h1 className="page-title">Checkout</h1>
        <div className="empty-state">
          <p>Nothing to checkout.</p>
          <Link to="/" className="btn" style={{ marginTop: '1rem' }}>
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          address,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Order failed');

      setOrderId(data._id);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="container">
        <div className="order-success">
          <h1>Order Placed</h1>
          <p>Thank you for your order, {user.name}.</p>
          <p className="order-id">Order ID: {orderId}</p>
          <Link to="/orders" className="btn" style={{ marginTop: '1.5rem' }}>
            View My Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>

          <div className="checkout-user-info">
            <p><strong>{user.name}</strong></p>
            <p>{user.email}</p>
          </div>

          <label>
            Address
            <textarea
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              required
            />
          </label>

          {error && <p className="message error-msg">{error}</p>}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Placing Order...' : `Place Order — $${cartTotal.toFixed(2)}`}
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          {items.map((item) => (
            <div key={item.productId} className="checkout-item">
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
