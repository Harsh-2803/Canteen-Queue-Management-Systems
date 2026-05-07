// Food images using Unsplash for high-quality placeholders
// In production, replace these with your actual food images

export const getStallImage = (stallName) => {
  const images = {
    'South Indian Stall': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80', // Dosa
    'North Indian Stall': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80', // Chole Bhature
    'Beverages & Snacks': 'https://images.unsplash.com/photo-1556910110-a5a63dfd393c?w=800&q=80', // Coffee
  };
  return images[stallName] || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80';
};

export const getMenuItemImage = (itemName) => {
  const images = {
    // South Indian
    'Masala Dosa': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80',
    'Idli Sambar': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
    'Medu Vada': 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600&q=80',
    'Upma': 'https://images.unsplash.com/photo-1645696259188-7e5471bd0819?w=600&q=80',
    'Filter Coffee': 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&q=80',
    
    // North Indian
    'Chole Bhature': 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&q=80',
    'Paneer Paratha': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
    'Samosa': 'https://images.unsplash.com/photo-1601050690117-d26e30b48a4a?w=600&q=80',
    'Aloo Paratha': 'https://images.unsplash.com/photo-1589301773859-cb3cd23f3f4a?w=600&q=80',
    'Masala Chai': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80',
    
    // Beverages & Snacks
    'Vada Pav': 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&q=80',
    'Sandwich': 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&q=80',
    'Cold Coffee': 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&q=80',
    'Fresh Juice': 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80',
    'Maggi': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
  };
  
  return images[itemName] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80';
};

export const getCategoryIcon = (category) => {
  const icons = {
    'main': '🍛',
    'breakfast': '🥐',
    'snacks': '🍟',
    'beverages': '☕',
    'desserts': '🍰',
  };
  return icons[category.toLowerCase()] || '🍽️';
};

// Fallback image on error
export const handleImageError = (e) => {
  e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80';
};
