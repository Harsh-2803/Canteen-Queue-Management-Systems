import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Clock, Plus, CheckCircle, Search, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { getMenuItems, getStallById } from '../services/api';
import { useCart } from '../context/CartContext';
import { getMenuItemImage, handleImageError } from '../utils/images';
import './MenuPage.css';

function MenuPage() {
  const { stallId } = useParams();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [stall, setStall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart, getItemCount } = useCart();

  useEffect(() => {
    loadData();
  }, [stallId]);

  const loadData = async () => {
    try {
      const [menuResponse, stallResponse] = await Promise.all([
        getMenuItems(stallId),
        getStallById(stallId)
      ]);
      setMenuItems(menuResponse.data);
      setStall(stallResponse.data);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item, stall);
    toast.success(`${item.name} added to cart!`, {
      icon: '🛒',
      duration: 2000,
    });
  };

  // Filter items based on search query
  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedItems = filteredItems.reduce((groups, item) => {
    const category = item.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {});

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <div>
            <Link to="/" className="btn btn-secondary">
              <ArrowLeft size={20} /> Back
            </Link>
          </div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {stall?.name}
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
        {/* Search Bar */}
        <motion.div 
          className="search-container"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="search-box">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <motion.button
                className="clear-search"
                onClick={() => setSearchQuery('')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={18} />
              </motion.button>
            )}
          </div>
          {searchQuery && (
            <p className="search-results">
              Found {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
            </p>
          )}
        </motion.div>

        {loading ? (
          <div className="grid grid-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="menu-item-card skeleton">
                <div className="skeleton-image"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text-sm"></div>
                <div className="skeleton-text-sm"></div>
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <motion.div 
            className="empty-search"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Search size={60} color="#9ca3af" />
            <h3>No items found</h3>
            <p>Try searching for something else</p>
            <button 
              className="btn btn-primary"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </motion.div>
        ) : (
          <div>
            {Object.entries(groupedItems).map(([category, items], catIndex) => (
              <motion.div 
                key={category} 
                className="category-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <h2 className="category-title">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </h2>
                <motion.div 
                  className="grid grid-3"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.05
                      }
                    }
                  }}
                >
                  {items.map(item => (
                    <motion.div 
                      key={item.id} 
                      className="menu-item-card"
                      variants={{
                        hidden: { opacity: 0, scale: 0.9 },
                        visible: { opacity: 1, scale: 1 }
                      }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    >
                      <div 
                        className="item-image"
                        style={{ backgroundImage: `url(${getMenuItemImage(item.name)})` }}
                      >
                        {!item.isAvailable && (
                          <span className="badge badge-danger out-of-stock-badge">Out of Stock</span>
                        )}
                      </div>
                      <div className="item-content">
                        <div className="item-header">
                          <h3>{item.name}</h3>
                        </div>
                        <div className="item-details">
                          <div className="price">₹{item.price}</div>
                          <div className="prep-time">
                            <Clock size={16} /> {item.prepTime} min
                          </div>
                        </div>
                        <motion.button
                          className="btn btn-primary"
                          onClick={() => handleAddToCart(item)}
                          disabled={!item.isAvailable}
                          whileHover={{ scale: item.isAvailable ? 1.05 : 1 }}
                          whileTap={{ scale: item.isAvailable ? 0.95 : 1 }}
                        >
                          {item.isAvailable ? (
                            <>
                              <Plus size={16} /> Add to Cart
                            </>
                          ) : (
                            'Unavailable'
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MenuPage;
