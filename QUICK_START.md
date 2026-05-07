# 🚀 Quick Start Guide

Get the Canteen Queue Management System running in 5 minutes!

## Prerequisites Check

Before starting, verify you have:
- ✅ Java 17 or higher
- ✅ PostgreSQL 15 or higher
- ✅ Node.js 16 or higher
- ✅ Maven 3.6 or higher

## Step 1: Database Setup (2 minutes)

### Option A: Using Script (Windows)
```bash
# Run the automated setup script
setup-database.bat
```

### Option B: Manual Setup
```bash
# Login to PostgreSQL
psql -U postgres

# In psql terminal:
CREATE DATABASE canteen_queue;
\q

# Run schema
psql -U postgres -d canteen_queue -f database/schema.sql

# Insert sample data
psql -U postgres -d canteen_queue -f database/sample_data.sql
```

## Step 2: Configure Razorpay (1 minute)

1. Sign up at https://razorpay.com (if you don't have an account)
2. Go to Settings → API Keys
3. Copy your **Test Key ID** and **Test Secret**
4. Update these files:
   - `backend/src/main/resources/application.properties`
   - `frontend/src/pages/PaymentPage.js` (line 32)

**For Testing**: You can use dummy keys initially, but payment won't work.

## Step 3: Start Backend (1 minute)

### Option A: Using Script (Windows)
```bash
# Run the automated start script
start-backend.bat
```

### Option B: Manual Start
```bash
cd backend
mvn spring-boot:run
```

Wait for: `Started CanteenQueueApplication in X seconds`

Backend will be available at: **http://localhost:8080**

## Step 4: Start Frontend (1 minute)

### Option A: Using Script (Windows)
```bash
# Run in a NEW terminal
start-frontend.bat
```

### Option B: Manual Start
```bash
cd frontend
npm install
npm start
```

Browser will automatically open at: **http://localhost:3000**

---

## 🎉 You're Ready!

### Test the System

#### 1. Student Order Flow (2 minutes)
1. **Browse Stalls**: Go to http://localhost:3000
2. **Order Food**: Click "South Indian Stall" → Add "Masala Dosa" and "Filter Coffee"
3. **Checkout**: Click Cart → Enter Name & Phone → Proceed to Payment
4. **Pay**: Use Razorpay test card:
   - Card: `4111 1111 1111 1111`
   - CVV: `123`
   - Expiry: `12/25`
5. **Track**: See your token number and order status

#### 2. Stall Dashboard (1 minute)
1. **Login**: Go to http://localhost:3000/stall/login
2. **Select**: Choose "South Indian Stall" (ID: 1)
3. **Password**: Enter anything (demo mode)
4. **View**: See your order from step 1
5. **Update**: Click "Mark Ready"

#### 3. Verify Real-time Updates
1. Keep tracking page open from step 1
2. Update status in stall dashboard
3. Watch tracking page update automatically! ✨

---

## 📊 Sample Test Data

### Stalls Available
1. **South Indian Stall** - ID: 1
   - Masala Dosa (₹45), Idli Sambar (₹30), Filter Coffee (₹20)
   
2. **North Indian Stall** - ID: 2
   - Chole Bhature (₹60), Paneer Paratha (₹50), Samosa (₹15)
   
3. **Beverages & Snacks** - ID: 3
   - Vada Pav (₹20), Sandwich (₹35), Cold Coffee (₹40)

### Razorpay Test Cards
- **Success**: `4111 1111 1111 1111`
- **Failure**: `4000 0000 0000 0002`
- CVV: Any 3 digits
- Expiry: Any future date

---

## ❓ Troubleshooting

### Backend won't start
```bash
# Check if port 8080 is already in use
netstat -ano | findstr :8080

# Kill the process if needed
taskkill /PID <PID> /F
```

### Frontend won't start
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm start
```

### Database connection error
- Verify PostgreSQL is running: `pg_isready`
- Check username/password in `backend/src/main/resources/application.properties`
- Ensure database exists: `psql -U postgres -l | grep canteen_queue`

### Payment not working
- Verify Razorpay keys are configured correctly
- Check browser console for errors
- Use test mode keys from Razorpay dashboard

---

## 🎯 What's Next?

1. **Explore Features**
   - Try walk-in orders from stall dashboard
   - Create multiple orders to see queue management
   - Test WebSocket real-time updates

2. **Customize**
   - Add more menu items in database
   - Change stall names and pricing
   - Modify UI colors and styling

3. **Deploy**
   - See full README.md for production deployment guide
   - Configure production Razorpay keys
   - Set up proper database hosting

---

## 📚 Need More Help?

- **Full Documentation**: See [README.md](README.md)
- **API Details**: Check API Documentation section in README
- **Architecture**: Review system architecture diagrams

---

**Happy Testing! 🍽️**
