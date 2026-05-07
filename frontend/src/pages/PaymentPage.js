import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder, createPaymentOrder, verifyPayment } from '../services/api';
import { useCart } from '../context/CartContext';
import './PaymentPage.css';

function PaymentPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const response = await getOrder(orderId);
      setOrder(response.data);
    } catch (error) {
      console.error('Error loading order:', error);
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      // Create Razorpay order
      const paymentOrderResponse = await createPaymentOrder(orderId);
      const { razorpayOrderId, amount } = paymentOrderResponse.data;

      // Load Razorpay checkout
      const options = {
        key: 'rzp_test_xxxxxxxxxxxxxx', // Replace with your Razorpay key
        amount: amount * 100,
        currency: 'INR',
        order_id: razorpayOrderId,
        name: 'Canteen Queue System',
        description: 'Food Order Payment',
        handler: async function (response) {
          try {
            // Verify payment
            const verifyResponse = await verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              orderId: parseInt(orderId)
            });

            if (verifyResponse.data.success) {
              clearCart();
              navigate(`/track/${orderId}`);
            } else {
              setError('Payment verification failed');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            setError('Payment verification failed');
          }
        },
        prefill: {
          name: order?.studentName,
          contact: order?.studentPhone
        },
        theme: {
          color: '#3b82f6'
        },
        modal: {
          ondismiss: function() {
            setError('Payment cancelled');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Error creating payment:', error);
      setError('Failed to initiate payment');
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading order details...</div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>💳 Payment</h1>
        </div>
      </nav>

      <div className="container">
        <div className="payment-container">
          <div className="card">
            <h2>Order Summary</h2>
            
            <div className="order-info">
              <div className="info-row">
                <span>Stall:</span>
                <strong>{order?.stallName}</strong>
              </div>
              <div className="info-row">
                <span>Token Number:</span>
                <strong>#{order?.tokenNumber}</strong>
              </div>
              <div className="info-row">
                <span>Status:</span>
                <span className={`badge badge-${order?.orderStatus?.toLowerCase()}`}>
                  {order?.orderStatus}
                </span>
              </div>
            </div>

            <div className="order-items">
              <h3>Items</h3>
              {order?.items.map((item, index) => (
                <div key={index} className="order-item">
                  <span>{item.itemName} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="payment-total">
              <h3>Total Amount</h3>
              <h2>₹{order?.totalAmount}</h2>
            </div>

            {error && <div className="error">{error}</div>}

            {order?.paymentStatus === 'PENDING' ? (
              <button
                className="btn btn-success btn-block"
                onClick={handlePayment}
              >
                Pay with Razorpay
              </button>
            ) : (
              <div className="success">
                Payment completed! Redirecting to order tracking...
              </div>
            )}

            <div className="payment-info">
              <p>🔒 Secure payment powered by Razorpay</p>
              <p>Supports UPI, Cards, Net Banking & Wallets</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
