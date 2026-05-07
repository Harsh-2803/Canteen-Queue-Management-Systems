import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMenuItems, createWalkinOrder } from '../../services/api';
import './WalkinOrderPage.css';

function WalkinOrderPage() {
  const navigate = useNavigate();
  const [stallId, setStallId] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const storedStallId = localStorage.getItem('stallId');
    const isAuthenticated = localStorage.getItem('isStallAuthenticated');

    if (!isAuthenticated || !storedStallId) {
      navigate('/stall/login');
      return;
    }

    setStallId(storedStallId);
    loadMenuItems(storedStallId);
  }, [navigate]);

  const loadMenuItems = async (id) => {
    try {
      const response = await getMenuItems(id);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      const updated = { ...selectedItems };
      delete updated[itemId];
      setSelectedItems(updated);
    } else {
      setSelectedItems({
        ...selectedItems,
        [itemId]: quantity
      });
    }
  };

  const getTotal = () => {
    return Object.entries(selectedItems).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(m => m.id === parseInt(itemId));
      return total + (item ? parseFloat(item.price) * quantity : 0);
    }, 0).toFixed(2);
  };

  const handleSubmit = async () => {
    const items = Object.entries(selectedItems).map(([itemId, quantity]) => ({
      menuItemId: parseInt(itemId),
      quantity: quantity
    }));

    if (items.length === 0) {
      alert('Please select at least one item');
      return;
    }

    setSubmitting(true);

    try {
      await createWalkinOrder({
        stallId: parseInt(stallId),
        items: items
      });

      alert('Walk-in order created successfully!');
      setSelectedItems({});
      navigate('/stall/dashboard');
    } catch (error) {
      console.error('Error creating walk-in order:', error);
      alert('Failed to create order');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading menu...</div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/stall/dashboard" className="btn btn-secondary">← Back</Link>
          <h1>Walk-in Order</h1>
          <div></div>
        </div>
      </nav>

      <div className="container">
        <div className="walkin-layout">
          <div className="menu-section">
            <h2>Select Items</h2>
            <div className="menu-grid">
              {menuItems.map(item => (
                <div key={item.id} className="menu-item">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <div className="item-price">₹{item.price}</div>
                  </div>
                  <div className="item-controls">
                    {selectedItems[item.id] ? (
                      <div className="quantity-selector">
                        <button
                          onClick={() => updateQuantity(item.id, selectedItems[item.id] - 1)}
                          className="qty-btn"
                        >
                          -
                        </button>
                        <span className="qty-display">{selectedItems[item.id]}</span>
                        <button
                          onClick={() => updateQuantity(item.id, selectedItems[item.id] + 1)}
                          className="qty-btn"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="btn btn-primary btn-sm"
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="summary-section">
            <div className="card">
              <h2>Order Summary</h2>
              
              {Object.keys(selectedItems).length === 0 ? (
                <div className="empty-summary">
                  <p>No items selected</p>
                </div>
              ) : (
                <>
                  <div className="summary-items">
                    {Object.entries(selectedItems).map(([itemId, quantity]) => {
                      const item = menuItems.find(m => m.id === parseInt(itemId));
                      return item ? (
                        <div key={itemId} className="summary-item">
                          <span>{item.name} x{quantity}</span>
                          <span>₹{(item.price * quantity).toFixed(2)}</span>
                        </div>
                      ) : null;
                    })}
                  </div>

                  <div className="summary-total">
                    <h3>Total</h3>
                    <h3>₹{getTotal()}</h3>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn btn-success btn-block"
                  >
                    {submitting ? 'Creating Order...' : 'Create Walk-in Order'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WalkinOrderPage;
