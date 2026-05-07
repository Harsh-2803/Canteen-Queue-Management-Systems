import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getActiveOrders, updateOrderStatus } from '../../services/api';
import { useStallWebSocket } from '../../hooks/useOrderWebSocket';
import './StallDashboardPage.css';

function StallDashboardPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stallId, setStallId] = useState(null);
  const { newOrder } = useStallWebSocket(stallId);

  useEffect(() => {
    const storedStallId = localStorage.getItem('stallId');
    const isAuthenticated = localStorage.getItem('isStallAuthenticated');

    if (!isAuthenticated || !storedStallId) {
      navigate('/stall/login');
      return;
    }

    setStallId(storedStallId);
    loadOrders(storedStallId);

    // Refresh orders every 30 seconds
    const interval = setInterval(() => loadOrders(storedStallId), 30000);
    return () => clearInterval(interval);
  }, [navigate]);

  useEffect(() => {
    if (newOrder && stallId) {
      // Add new order to the list or update existing
      setOrders(prevOrders => {
        const existingIndex = prevOrders.findIndex(o => o.id === newOrder.id);
        if (existingIndex >= 0) {
          const updated = [...prevOrders];
          updated[existingIndex] = newOrder;
          return updated;
        }
        return [newOrder, ...prevOrders];
      });
    }
  }, [newOrder, stallId]);

  const loadOrders = async (id) => {
    try {
      const response = await getActiveOrders(id);
      setOrders(response.data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      loadOrders(stallId);
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('stallId');
    localStorage.removeItem('isStallAuthenticated');
    navigate('/stall/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'pending';
      case 'PREPARING': return 'preparing';
      case 'READY': return 'ready';
      default: return 'pending';
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'PENDING': return 'PREPARING';
      case 'PREPARING': return 'READY';
      case 'READY': return 'COMPLETED';
      default: return null;
    }
  };

  const getNextStatusLabel = (currentStatus) => {
    switch (currentStatus) {
      case 'PENDING': return 'Start Preparing';
      case 'PREPARING': return 'Mark Ready';
      case 'READY': return 'Complete';
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>📊 Stall Dashboard</h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/stall/walkin" className="btn btn-success">
              + Walk-in Order
            </Link>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Pending</h3>
            <div className="stat-number">
              {orders.filter(o => o.orderStatus === 'PENDING').length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Preparing</h3>
            <div className="stat-number">
              {orders.filter(o => o.orderStatus === 'PREPARING').length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Ready</h3>
            <div className="stat-number">
              {orders.filter(o => o.orderStatus === 'READY').length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Total Active</h3>
            <div className="stat-number">{orders.length}</div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <h3>No active orders</h3>
            <p>New orders will appear here automatically</p>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map(order => (
              <div key={order.id} className={`order-card status-${getStatusColor(order.orderStatus)}`}>
                <div className="order-header">
                  <div className="token-badge">#{order.tokenNumber}</div>
                  <span className={`badge badge-${getStatusColor(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </div>

                <div className="order-type">
                  {order.orderType === 'ONLINE' ? '💳 Online' : '💵 Walk-in'}
                </div>

                {order.studentName && (
                  <div className="customer-info">
                    <div>👤 {order.studentName}</div>
                    {order.studentPhone && <div>📱 {order.studentPhone}</div>}
                  </div>
                )}

                <div className="order-items-list">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-row">
                      <span>{item.itemName} x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">₹{order.totalAmount}</div>
                  {getNextStatus(order.orderStatus) && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleStatusUpdate(order.id, getNextStatus(order.orderStatus))}
                    >
                      {getNextStatusLabel(order.orderStatus)}
                    </button>
                  )}
                </div>

                <div className="order-time">
                  {new Date(order.createdAt).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StallDashboardPage;
