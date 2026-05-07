import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Clock, CheckCircle, ChefHat, Package, PartyPopper, Bell } from 'lucide-react';
import toast from 'react-hot-toast';
import { getOrder } from '../services/api';
import { useOrderWebSocket } from '../hooks/useOrderWebSocket';
import './OrderTrackingPage.css';

function OrderTrackingPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { order: wsOrder } = useOrderWebSocket(orderId);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  useEffect(() => {
    if (wsOrder) {
      const previousStatus = order?.orderStatus;
      setOrder(wsOrder);
      
      // Show toast on status change
      if (previousStatus && previousStatus !== wsOrder.orderStatus) {
        if (wsOrder.orderStatus === 'PREPARING') {
          toast.success('Your order is being prepared!', { icon: '👨‍🍳' });
        } else if (wsOrder.orderStatus === 'READY') {
          toast.success('Your order is ready for collection!', { icon: '✅', duration: 5000 });
        } else if (wsOrder.orderStatus === 'COMPLETED') {
          toast.success('Order completed! Thank you!', { icon: '🎉' });
        }
      }
    }
  }, [wsOrder]);

  const loadOrder = async () => {
    try {
      const response = await getOrder(orderId);
      setOrder(response.data);
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING': return Clock;
      case 'PREPARING': return ChefHat;
      case 'READY': return CheckCircle;
      case 'COMPLETED': return PartyPopper;
      default: return Package;
    }
  };

  const isStepActive = (stepStatus) => {
    const statusOrder = ['PENDING', 'PREPARING', 'READY', 'COMPLETED'];
    const currentIndex = statusOrder.indexOf(order?.orderStatus);
    const stepIndex = statusOrder.indexOf(stepStatus);
    return stepIndex <= currentIndex;
  };

  const formatEstimatedTime = (time) => {
    if (!time) return 'Calculating...';
    const date = new Date(time);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <Clock size={40} color="#667eea" />
          </motion.div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="btn btn-secondary">
            <Home size={20} /> Home
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Track Order
          </motion.h1>
          <div></div>
        </div>
      </nav>

      <div className="container">
        <div className="tracking-container">
          <motion.div 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="token-display"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="token-number">
                <motion.h1
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.3 }}
                >
                  #{order?.tokenNumber}
                </motion.h1>
                <p>Your Token Number</p>
              </div>
              <div className="status-badge">
                <motion.span 
                  className={`badge badge-${order?.orderStatus?.toLowerCase()}`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {React.createElement(getStatusIcon(order?.orderStatus), { size: 20 })} {order?.orderStatus}
                </motion.span>
              </div>
            </motion.div>

            <div className="order-details">
              <div className="detail-row">
                <span>Stall:</span>
                <strong>{order?.stallName}</strong>
              </div>
              <div className="detail-row">
                <span>Order Type:</span>
                <strong>{order?.orderType}</strong>
              </div>
              <div className="detail-row">
                <span>Estimated Time:</span>
                <strong>{formatEstimatedTime(order?.estimatedTime)}</strong>
              </div>
              <div className="detail-row">
                <span>Total Amount:</span>
                <strong className="amount">₹{order?.totalAmount}</strong>
              </div>
            </div>

            <div className="progress-tracker">
              <h3>Order Progress</h3>
              <div className="progress-steps">
                <motion.div 
                  className={`step ${isStepActive('PENDING') ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div 
                    className="step-icon"
                    animate={isStepActive('PENDING') ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: order?.orderStatus === 'PENDING' ? Infinity : 0 }}
                  >
                    <Clock size={24} />
                  </motion.div>
                  <div className="step-label">Order Placed</div>
                </motion.div>
                <motion.div 
                  className={`step ${isStepActive('PREPARING') ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div 
                    className="step-icon"
                    animate={isStepActive('PREPARING') && order?.orderStatus === 'PREPARING' ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 1, repeat: order?.orderStatus === 'PREPARING' ? Infinity : 0 }}
                  >
                    <ChefHat size={24} />
                  </motion.div>
                  <div className="step-label">Preparing</div>
                </motion.div>
                <motion.div 
                  className={`step ${isStepActive('READY') ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.div 
                    className="step-icon"
                    animate={isStepActive('READY') && order?.orderStatus === 'READY' ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.6, repeat: order?.orderStatus === 'READY' ? Infinity : 0 }}
                  >
                    <CheckCircle size={24} />
                  </motion.div>
                  <div className="step-label">Ready</div>
                </motion.div>
                <motion.div 
                  className={`step ${isStepActive('COMPLETED') ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <motion.div 
                    className="step-icon"
                    animate={isStepActive('COMPLETED') ? { rotate: [0, 360] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <PartyPopper size={24} />
                  </motion.div>
                  <div className="step-label">Completed</div>
                </motion.div>
              </div>
            </div>

            <div className="order-items-section">
              <h3>Order Items</h3>
              {order?.items.map((item, index) => (
                <div key={index} className="item-row">
                  <span>{item.itemName} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {order?.orderStatus === 'READY' && (
              <motion.div 
                className="ready-alert"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring" }}
              >
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Bell size={48} color="#10b981" />
                </motion.div>
                <h2>Your order is ready for collection!</h2>
                <p>Please collect your order from {order?.stallName}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default OrderTrackingPage;
