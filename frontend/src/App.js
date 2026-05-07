import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import StallLoginPage from './pages/stall/StallLoginPage';
import StallDashboardPage from './pages/stall/StallDashboardPage';
import WalkinOrderPage from './pages/stall/WalkinOrderPage';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#1f2937',
                padding: '16px',
                borderRadius: '12px',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          <Routes>
            {/* Student Portal Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/menu/:stallId" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/payment/:orderId" element={<PaymentPage />} />
            <Route path="/track/:orderId" element={<OrderTrackingPage />} />
            
            {/* Stall Dashboard Routes */}
            <Route path="/stall/login" element={<StallLoginPage />} />
            <Route path="/stall/dashboard" element={<StallDashboardPage />} />
            <Route path="/stall/walkin" element={<WalkinOrderPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
