# Canteen Queue System - System Architecture

## Overview
The Canteen Queue System is a comprehensive web application designed to streamline food ordering and queue management in canteen environments. The system supports both online orders with payment and walk-in orders managed by stall owners.

## System Architecture

### Technology Stack

#### Frontend
- **Framework**: React.js
- **Routing**: React Router
- **HTTP Client**: Axios
- **Real-time Communication**: Socket.io Client
- **Styling**: CSS

#### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Build Tool**: Maven
- **Database**: PostgreSQL
- **Payment Integration**: Razorpay
- **Real-time Communication**: WebSocket
- **ORM**: Spring Data JPA

#### Additional Dependencies
- Lombok (for reducing boilerplate code)
- Commons Codec (for HMAC signature verification)
- JSON Library
- Spring Boot DevTools
- Spring Boot Validation

## System Components

### 1. Frontend (React Application)

The frontend provides three main interfaces:

#### A. Student Interface
- Browse available stalls and menu items
- Create and place orders
- Make online payments via Razorpay
- View order status in real-time
- Receive notifications when order is ready

#### B. Stall Owner Interface
- View and manage incoming orders
- Create walk-in orders for customers at the counter
- Update order status (Preparing → Ready → Completed)
- View order history and analytics
- Manage menu items

#### C. Admin Interface
- Manage stall accounts
- Oversee system-wide operations
- View analytics and reports
- Manage menu items for all stalls

### 2. Backend (Spring Boot Application)

The backend is structured with the following layers:

#### Controller Layer
- **OrderController**: Handles order creation, retrieval, and status updates
- **StallController**: Manages stall operations
- **MenuController**: Handles menu item CRUD operations
- **PaymentController**: Manages payment processing and verification
- **WalkinOrderController**: Handles walk-in order creation

#### Service Layer
- **OrderService**: Business logic for order management
- **PaymentService**: Razorpay integration and payment verification
- **StallService**: Stall management operations
- **MenuService**: Menu item management
- **WebSocketService**: Real-time notifications

#### Repository Layer
- Uses Spring Data JPA for database operations
- Repositories for Order, MenuItem, Stall, and other entities

#### DTOs (Data Transfer Objects)
- **OrderRequest**: Student order creation
- **WalkinOrderRequest**: Walk-in order creation
- **OrderItemRequest**: Individual order items
- **PaymentVerificationRequest**: Payment verification data

### 3. Database (PostgreSQL)

#### Main Entities
- **Stall**: Canteen stall information
- **MenuItem**: Food items with pricing
- **Order**: Order details with status tracking
- **OrderItem**: Individual items in an order
- **Payment**: Payment transaction records

#### Order Status Flow
```
PENDING → PAID → PREPARING → READY → COMPLETED
```

For walk-in orders:
```
PAID → PREPARING → READY → COMPLETED
```

### 4. Payment Gateway (Razorpay)

#### Payment Flow
1. Student initiates checkout
2. Backend creates Razorpay order
3. Frontend loads Razorpay checkout modal
4. Student completes payment
5. Razorpay sends payment details to frontend
6. Frontend sends verification request to backend
7. Backend verifies signature using HMAC SHA256
8. Order status updated to PAID

#### Security
- HMAC signature verification
- API key and secret stored securely
- Payment amount verification

### 5. Real-time Updates (WebSocket)

#### Features
- Live order status updates to students
- New order notifications to stall owners
- Order queue updates
- Real-time dashboard updates

#### WebSocket Events
- `newOrder`: Notifies stall of new order
- `orderStatusUpdate`: Updates student on order status
- `queueUpdate`: Updates queue information

## User Flows

### Student Flow
1. **Browse Menu**
   - View available stalls
   - Browse menu items with prices
   
2. **Place Order**
   - Select items and quantities
   - Enter contact information
   - Review order summary
   
3. **Payment**
   - Proceed to payment via Razorpay
   - Complete secure payment
   
4. **Track Order**
   - Receive confirmation
   - Track order status in real-time
   - Get notified when order is ready
   
5. **Collect Order**
   - Arrive at stall when notified
   - Collect prepared order

### Stall Owner Flow
1. **Login**
   - Authenticate with stall credentials
   
2. **View Dashboard**
   - See pending orders
   - View order queue
   - Monitor active orders
   
3. **Manage Orders**
   - Accept new orders
   - Update status as preparing
   - Mark orders as ready when complete
   - Mark as completed when collected
   
4. **Walk-in Orders**
   - Access walk-in order interface
   - Select items for counter customer
   - Create order directly (bypasses payment)
   - Process order through normal flow

### Admin Flow
1. **System Management**
   - Manage stall accounts
   - View system analytics
   
2. **Content Management**
   - Add/edit/remove menu items
   - Update stall information
   
3. **Monitoring**
   - View all orders across stalls
   - Generate reports
   - Monitor system health

## API Endpoints

### Order Management
- `POST /api/orders` - Create new order
- `GET /api/orders/{id}` - Get order details
- `GET /api/orders/stall/{stallId}` - Get orders for stall
- `PUT /api/orders/{id}/status` - Update order status

### Walk-in Orders
- `POST /api/orders/walkin` - Create walk-in order

### Payment
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment signature

### Menu Management
- `GET /api/menu/{stallId}` - Get menu items for stall
- `POST /api/menu` - Add menu item
- `PUT /api/menu/{id}` - Update menu item
- `DELETE /api/menu/{id}` - Delete menu item

### Stall Management
- `GET /api/stalls` - Get all stalls
- `GET /api/stalls/{id}` - Get stall details
- `POST /api/stalls` - Create stall (admin only)

## Security Considerations

### Authentication & Authorization
- Stall owner authentication for dashboard access
- Admin authentication for management functions
- Session management with localStorage

### Payment Security
- Razorpay signature verification
- Secure API key management
- Amount verification before processing

### Data Validation
- Input validation using Spring Boot Validation
- Request DTOs with validation constraints
- SQL injection prevention via JPA

## Deployment

### Frontend Deployment
- Build optimized production bundle
- Deploy to static hosting (Netlify, Vercel)
- Configure environment variables for API endpoints

### Backend Deployment
- Package as executable JAR
- Deploy to cloud platform (Heroku, AWS, Railway)
- Configure PostgreSQL database
- Set environment variables for secrets

### Database
- PostgreSQL instance
- Connection pooling configured
- Regular backups scheduled

## Future Enhancements

1. **Mobile Application**
   - Native iOS and Android apps
   - Push notifications

2. **Advanced Analytics**
   - Sales reports
   - Popular items analysis
   - Peak hours identification

3. **Loyalty Program**
   - Points system
   - Discounts and rewards

4. **QR Code Integration**
   - QR code for order tracking
   - Quick menu access

5. **Inventory Management**
   - Stock tracking
   - Low stock alerts
   - Automatic item disabling

6. **Rating System**
   - Customer reviews
   - Item ratings
   - Stall ratings

## Conclusion

The Canteen Queue System provides a modern, efficient solution for managing food orders in canteen environments. By integrating online ordering, payment processing, and real-time updates, it significantly improves the customer experience while streamlining operations for stall owners.
