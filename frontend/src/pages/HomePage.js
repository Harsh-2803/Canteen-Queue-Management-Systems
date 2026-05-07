import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, ShoppingCart, Clock, Users, Search, ChefHat, Bell, ArrowRight } from 'lucide-react';
import { getAllStalls } from '../services/api';
import { useCart } from '../context/CartContext';
import { getStallImage } from '../utils/images';
import './HomePage.css';

function HomePage() {
  const [stalls, setStalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getItemCount } = useCart();

  useEffect(() => {
    loadStalls();
  }, []);

  const loadStalls = async () => {
    try {
      const response = await getAllStalls();
      setStalls(response.data);
    } catch (error) {
      console.error('Error loading stalls:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Utensils size={28} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
            Canteen Queue System
          </motion.h1>
          <div>
            <Link to="/cart" className="btn btn-primary cart-btn">
              <ShoppingCart size={20} />
              <span>Cart ({getItemCount()})</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <motion.div 
          className="hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Welcome to Campus Canteen
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Order online, skip the queue, and collect your food when ready!
          </motion.p>
        </motion.div>

        {loading ? (
          <div className="grid grid-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="stall-card skeleton">
                <div className="skeleton-icon"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text-sm"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid grid-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {stalls.map((stall, index) => (
              <motion.div
                key={stall.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <Link to={`/menu/${stall.id}`} className="stall-card">
                  <div 
                    className="stall-image"
                    style={{ backgroundImage: `url(${getStallImage(stall.name)})` }}
                  >
                    <div className="stall-overlay"></div>
                  </div>
                  <div className="stall-content">
                    <motion.div 
                      className="stall-icon"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Utensils size={48} />
                    </motion.div>
                    <h3>{stall.name}</h3>
                    <div className="stall-info">
                      <span><Clock size={16} /> {stall.avgPrepTime} min</span>
                      <span><Users size={16} /> {stall.capacity}</span>
                    </div>
                    <motion.button 
                      className="btn btn-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Menu <ArrowRight size={16} />
                    </motion.button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div 
          className="features"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>How It Works</h3>
          <motion.div 
            className="grid grid-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            <motion.div 
              className="feature-card"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <div className="feature-icon">
                <div className="feature-number">1</div>
                <Search size={32} />
              </div>
              <h4>Browse Menu</h4>
              <p>Select your favorite stall and choose items</p>
            </motion.div>
            <motion.div 
              className="feature-card"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <div className="feature-icon">
                <div className="feature-number">2</div>
                <ShoppingCart size={32} />
              </div>
              <h4>Pay Online</h4>
              <p>Secure payment via UPI/GPay</p>
            </motion.div>
            <motion.div 
              className="feature-card"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <div className="feature-icon">
                <div className="feature-number">3</div>
                <Bell size={32} />
              </div>
              <h4>Collect Food</h4>
              <p>Get notified when your order is ready</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default HomePage;
