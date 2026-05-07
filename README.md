# 🍽️ Canteen Queue Management System

A comprehensive online food ordering system for campus canteens with real-time queue management, payment integration, and live order tracking.

## 📋 Table of Contents
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing Guide](#testing-guide)
- [Project Structure](#project-structure)

---

## ✨ Features

### Student Portal
- 🏪 Browse multiple food stalls and their menus
- 🛒 Add items to cart with quantity management
- 💳 Secure online payment via Razorpay (UPI/GPay/Cards)
- 🎫 Token-based order tracking
- 📊 Real-time order status updates via WebSocket
- ⏰ Dynamic estimated collection time

### Stall Dashboard
- 📱 View all active orders (Pending, Preparing, Ready)
- 🔄 Real-time order notifications
- 👥 Quick walk-in order logging
- ✅ Update order status with one click
- 📈 Live queue statistics

### Queue Management
- 🎯 FCFS (First Come First Serve) token system
- 🔢 Auto-generated daily token numbers
- ⏱️ Intelligent time estimation based on queue length
- 🔀 Unified queue for online + walk-in orders

---

## 🛠️ Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.x**
  - Spring Web (REST APIs)
  - Spring Data JPA (ORM)
  - Spring WebSocket (Real-time updates)
- **PostgreSQL 15+**
- **Razorpay Java SDK 1.4.6** (Payment Gateway)
- **Maven** (Build tool)

### Frontend
- **React 18.x**
- **React Router 6** (Navigation)
- **Axios** (HTTP Client)
- **SockJS + STOMP** (WebSocket Client)
- **npm** (Package Manager)

---

## 🏗️ Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│  Student Portal │◄────────┤   REST APIs      │────────►│  PostgreSQL │
│   (React App)   │         │  (Spring Boot)   │         │  Database   │
└────────┬────────┘         └─────────┬────────┘         └─────────────┘
         │                            │
         │  WebSocket                 │  WebSocket
         │  (Order Updates)           │  (Stall Updates)
         │                            │
         ▼                            ▼
┌─────────────────┐         ┌──────────────────┐
│ Order Tracking  │         │ Stall Dashboard  │
│     Page        │         │   (React App)    │
└─────────────────┘         └──────────────────┘
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

1. **Java Development Kit (JDK) 17+**
   ```bash
   java -version
   ```

2. **Maven 3.6+**
   ```bash
   mvn -version
   ```

3. **PostgreSQL 15+**
   ```bash
   psql --version
   ```

4. **Node.js 16+ and npm**
   ```bash
   node -v
   npm -v
   ```

5. **Razorpay Account** (for payment integration)
   - Sign up at https://razorpay.com
   - Get Test API Key ID and Secret

---

## 🚀 Installation & Setup

### 1. Database Setup

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE canteen_queue;

# Exit psql
\q

# Run schema creation (from project root)
psql -U postgres -d canteen_queue -f database/schema.sql

# Insert sample data
psql -U postgres -d canteen_queue -f database/sample_data.sql
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Update application.properties with your credentials
# Edit: src/main/resources/application.properties
# - Database password
# - Razorpay API keys

# Install dependencies and build
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start at `http://localhost:8080`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Update Razorpay key in PaymentPage.js
# Edit: src/pages/PaymentPage.js
# Line 32: Replace 'rzp_test_xxxxxxxxxxxxxx' with your Razorpay Test Key

# Start development server
npm start
```

The frontend will start at `http://localhost:3000`

---

## 🎮 Running the Application

### Start Backend
```bash
cd backend
mvn spring-boot:run
```

### Start Frontend
```bash
cd frontend
npm start
```

### Access Applications
- **Student Portal**: http://localhost:3000
- **Stall Dashboard**: http://localhost:3000/stall/login
- **API Docs**: http://localhost:8080/api

---

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Stall & Menu APIs

**GET** `/menu/stalls`
- Returns list of all online-enabled stalls

**GET** `/menu/stall/{stallId}/items`
- Returns available menu items for a stall

### Order APIs

**POST** `/orders/create`
- Create new online order (before payment)
- Body: `{ stallId, studentName, studentPhone, items: [{menuItemId, quantity}] }`

**POST** `/orders/walkin`
- Create walk-in order (stall operator)
- Body: `{ stallId, items: [{menuItemId, quantity}] }`

**GET** `/orders/{orderId}`
- Get order details by ID

**GET** `/orders/stall/{stallId}/active`
- Get active orders for stall dashboard

**PUT** `/orders/{orderId}/status`
- Update order status
- Body: `{ status: "PREPARING" | "READY" | "COMPLETED" }`

**GET** `/orders/track/{tokenNumber}/stall/{stallId}`
- Track order by token number

### Payment APIs

**POST** `/payment/create-order`
- Create Razorpay order
- Body: `{ orderId }`

**POST** `/payment/verify`
- Verify payment signature
- Body: `{ razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId }`

### WebSocket Endpoints

**Connection**: `ws://localhost:8080/ws`

**Subscribe**:
- `/topic/stall/{stallId}/orders` - New orders for stall
- `/topic/order/{orderId}/status` - Order status updates

---

## ✅ Testing Guide

### 1. Student Workflow Test

1. **Browse Stalls**
   - Navigate to http://localhost:3000
   - View 3 stalls displayed on homepage

2. **Select Menu Items**
   - Click on any stall (e.g., "South Indian Stall")
   - Add items to cart (Masala Dosa, Filter Coffee)

3. **Checkout**
   - Click "Cart" button
   - Enter Name and Phone Number
   - Click "Proceed to Payment"

4. **Payment**
   - Razorpay modal should open
   - Use test card: `4111 1111 1111 1111`
   - CVV: Any 3 digits, Expiry: Any future date
   - Complete payment

5. **Track Order**
   - After successful payment, you'll be redirected to tracking page
   - Note your token number
   - Order status should be "PREPARING"

### 2. Stall Dashboard Test

1. **Login**
   - Navigate to http://localhost:3000/stall/login
   - Select "South Indian Stall" (ID: 1)
   - Enter any password
   - Click "Login to Dashboard"

2. **View Active Orders**
   - You should see the online order created in Step 1
   - Order card shows token number, items, total amount

3. **Update Order Status**
   - Click "Mark Ready" on the order
   - Order status changes to "READY"
   - Student tracking page updates in real-time (if open)

4. **Create Walk-in Order**
   - Click "+ Walk-in Order" button
   - Select items (e.g., Idli Sambar x2)
   - Click "Create Walk-in Order"
   - New token generated automatically
   - Order appears on dashboard

### 3. WebSocket Test

1. Open student tracking page in one browser tab
2. Open stall dashboard in another tab
3. Update order status in dashboard
4. Verify tracking page updates immediately without refresh

### 4. Queue Management Test

1. Create multiple orders quickly
2. Check token numbers increment: #1, #2, #3...
3. Verify estimated time increases with queue length
4. Token numbers reset next day (midnight)

---

## 📁 Project Structure

```
canteen-queue-system/
├── backend/
│   ├── src/main/java/com/canteen/queue/
│   │   ├── CanteenQueueApplication.java
│   │   ├── config/
│   │   │   ├── WebSocketConfig.java
│   │   │   └── CorsConfig.java
│   │   ├── entity/
│   │   │   ├── Stall.java
│   │   │   ├── MenuItem.java
│   │   │   ├── Order.java
│   │   │   ├── OrderItem.java
│   │   │   └── enums/
│   │   ├── repository/
│   │   ├── service/
│   │   ├── controller/
│   │   └── dto/
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── MenuPage.js
│   │   │   ├── CartPage.js
│   │   │   ├── PaymentPage.js
│   │   │   ├── OrderTrackingPage.js
│   │   │   └── stall/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── hooks/
│   │   │   └── useOrderWebSocket.js
│   │   ├── context/
│   │   │   └── CartContext.js
│   │   └── App.js
│   └── package.json
├── database/
│   ├── schema.sql
│   └── sample_data.sql
└── README.md
```

---

## 🔧 Configuration

### Backend Configuration (application.properties)

```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/canteen_queue
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

# Razorpay
razorpay.key.id=YOUR_RAZORPAY_KEY_ID
razorpay.key.secret=YOUR_RAZORPAY_KEY_SECRET
```

### Frontend Configuration

Update Razorpay key in `src/pages/PaymentPage.js`:
```javascript
const options = {
  key: 'YOUR_RAZORPAY_KEY_ID',
  // ...
}
```

---

## 🐛 Troubleshooting

### Backend Issues

**Port 8080 already in use**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

**Database connection failed**
- Check PostgreSQL is running
- Verify credentials in application.properties
- Ensure database exists: `canteen_queue`

### Frontend Issues

**npm install fails**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**WebSocket connection refused**
- Ensure backend is running on port 8080
- Check CORS configuration in backend

---

## 📊 Sample Data

The system comes with pre-populated data:

### Stalls
1. South Indian Stall (Avg prep: 8 min)
2. North Indian Stall (Avg prep: 10 min)
3. Beverages & Snacks (Avg prep: 5 min)

### Menu Items (5 per stall)
- South Indian: Masala Dosa, Idli Sambar, Medu Vada, Upma, Filter Coffee
- North Indian: Chole Bhature, Paneer Paratha, Samosa, Aloo Paratha, Masala Chai
- Beverages: Vada Pav, Sandwich, Cold Coffee, Fresh Juice, Maggi

---

## 🎯 Key Implementation Notes

### Queue Logic
- **Token Generation**: Sequential per stall, resets daily at midnight
- **Time Estimation**: `(pending_orders + preparing_orders) × avg_prep_time + current_order_time + 3min_buffer`
- **Walk-in Priority**: Same queue as online orders, FCFS maintained

### Payment Flow
1. Create order → Status: PENDING
2. Create Razorpay order
3. Student pays via Razorpay
4. Verify signature (HMAC-SHA256)
5. Update order → Status: PREPARING
6. Notify stall dashboard via WebSocket

### Real-time Updates
- New order → Broadcast to stall dashboard
- Status change → Notify student tracking page
- WebSocket reconnection on network failure

---

## 🔒 Security Considerations

- ✅ Payment signature verification (HMAC)
- ✅ CORS configuration for production
- ✅ SQL injection prevention (JPA/Hibernate)
- ⚠️ **TODO**: Implement proper stall authentication (JWT)
- ⚠️ **TODO**: Add API rate limiting
- ⚠️ **TODO**: Input validation on all endpoints

---

## 🚀 Production Deployment

### Backend
```bash
# Build JAR
mvn clean package

# Run with production profile
java -jar target/queue-1.0.0.jar --spring.profiles.active=prod
```

### Frontend
```bash
# Build for production
npm run build

# Deploy to static hosting (Netlify/Vercel)
```

### Environment Variables
- Set Razorpay production keys
- Update database connection
- Configure CORS for production domain

---

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Support

For issues or questions, please check:
1. Database is running and populated
2. Backend is running on port 8080
3. Razorpay keys are correctly configured
4. WebSocket connections are not blocked by firewall

---

**Built with ❤️ for efficient canteen management**
