import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/api';
import { getMenuItemImage } from '../utils/images';
import './CartPage.css';

function CartPage() {
  const navigate = useNavigate();
  const { cartItems, stallId, stallName, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (cartItems.length === 0) {
      setError('Your cart is empty');
      toast.error('Your cart is empty!');
      return;
    }

    if (!studentName || !studentPhone) {
      setError('Please fill in all fields');
      toast.error('Please fill in all required fields');
      return;
    }

    if (studentPhone.length < 10) {
      setError('Please enter a valid phone number');
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        stallId: stallId,
        studentName: studentName,
        studentPhone: studentPhone,
        items: cartItems.map(item => ({
          menuItemId: item.id,
          quantity: item.quantity
        }))
      };

      const response = await createOrder(orderData);
      const orderId = response.data.id;
      
      toast.success('Order created successfully!');
      // Navigate to payment page
      navigate(`/payment/${orderId}`);
    } catch (error) {
      console.error('Error creating order:', error);
      setError('Failed to create order. Please try again.');
      toast.error('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-content">
            <h1><ShoppingCart size={28} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Cart</h1>
          </div>
        </nav>
        <div className="container">
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <ShoppingBag size={80} color="#9ca3af" strokeWidth={1.5} />
            </motion.div>
            <h3>Your cart is empty</h3>
            <p>Add items from a stall to get started</p>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={20} /> Browse Stalls
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to={`/menu/${stallId}`} className="btn btn-secondary">
            <ArrowLeft size={20} /> Back
          </Link>
          <h1><ShoppingCart size={28} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Cart</h1>
          <div></div>
        </div>
      </nav>

      <div className="container">
        <div className="cart-layout">
          <div className="cart-items">
            <div className="card">
              <div className="stall-header">
                <h2>{stallName}</h2>
                <motion.button 
                  onClick={() => {
                    clearCart();
                    toast.success('Cart cleared');
                  }} 
                  className="btn btn-danger btn-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 size={16} /> Clear Cart
                </motion.button>
              </div>
              
              <AnimatePresence>
                {cartItems.map(item => (
                  <motion.div 
                    key={item.id} 
                    className="cart-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="item-image-thumb" style={{ backgroundImage: `url(${getMenuItemImage(item.name)})` }}></div>
                    <div className="item-info">
                      <h3>{item.name}</h3>
                      <div className="item-price">₹{item.price}</div>
                    </div>
                    <div className="item-actions">
                      <div className="quantity-control">
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="qty-btn"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Minus size={16} />
                        </motion.button>
                        <span className="quantity">{item.quantity}</span>
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="qty-btn"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Plus size={16} />
                        </motion.button>
                      </div>
                      <div className="item-total">₹{(item.price * item.quantity).toFixed(2)}</div>
                      <motion.button
                        onClick={() => {
                          removeFromCart(item.id);
                          toast.success(`${item.name} removed from cart`);
                        }}
                        className="remove-btn"
                        whileHover={{ scale: 1.1, color: '#ef4444' }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="cart-total">
                <h3>Total</h3>
                <h3>₹{getTotal()}</h3>
              </div>
            </div>
          </div>

          <div className="order-form">
            <div className="card">
              <h2>Your Details</h2>
              <form onSubmit={handleSubmitOrder}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    required
                  />
                </div>

                {error && <div className="error">{error}</div>}

                <motion.button
                  type="submit"
                  className="btn btn-success btn-block"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? (
                    'Processing...'
                  ) : (
                    <>
                      <CreditCard size={20} />
                      Proceed to Payment (₹{getTotal()})
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
