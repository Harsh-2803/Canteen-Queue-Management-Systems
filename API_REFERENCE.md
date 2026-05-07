# 📡 API Reference Guide

Complete reference for all REST API endpoints in the Canteen Queue Management System.

## Base URL
```
http://localhost:8080/api
```

---

## 🏪 Stall APIs

### Get All Stalls
Returns list of all online-enabled stalls.

**Endpoint**: `GET /menu/stalls`

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "South Indian Stall",
    "capacity": 12,
    "avgPrepTime": 8,
    "isOnlineEnabled": true
  }
]
```

---

### Get Stall by ID
Get details of a specific stall.

**Endpoint**: `GET /menu/stalls/{id}`

**Parameters**:
- `id` (path) - Stall ID

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "South Indian Stall",
  "capacity": 12,
  "avgPrepTime": 8,
  "isOnlineEnabled": true
}
```

---

## 🍽️ Menu APIs

### Get Menu Items by Stall
Returns all available menu items for a stall.

**Endpoint**: `GET /menu/stall/{stallId}/items`

**Parameters**:
- `stallId` (path) - Stall ID

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Masala Dosa",
    "price": 45.00,
    "prepTime": 8,
    "isAvailable": true,
    "imageUrl": null,
    "category": "meals"
  }
]
```

---

### Get Menu Item by ID
Get details of a specific menu item.

**Endpoint**: `GET /menu/items/{id}`

**Parameters**:
- `id` (path) - Menu Item ID

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "Masala Dosa",
  "price": 45.00,
  "prepTime": 8,
  "isAvailable": true,
  "imageUrl": null,
  "category": "meals"
}
```

---

## 📝 Order APIs

### Create Online Order
Create a new online order (before payment).

**Endpoint**: `POST /orders/create`

**Request Body**:
```json
{
  "stallId": 1,
  "studentName": "John Doe",
  "studentPhone": "9876543210",
  "items": [
    {
      "menuItemId": 1,
      "quantity": 2
    },
    {
      "menuItemId": 5,
      "quantity": 1
    }
  ]
}
```

**Response** (201 Created):
```json
{
  "id": 123,
  "tokenNumber": 15,
  "stallName": "South Indian Stall",
  "orderType": "ONLINE",
  "totalAmount": 110.00,
  "orderStatus": "PENDING",
  "paymentStatus": "PENDING",
  "estimatedTime": "2024-10-09T13:45:00",
  "items": [
    {
      "itemName": "Masala Dosa",
      "quantity": 2,
      "price": 45.00
    },
    {
      "itemName": "Filter Coffee",
      "quantity": 1,
      "price": 20.00
    }
  ],
  "createdAt": "2024-10-09T13:30:00",
  "studentName": "John Doe",
  "studentPhone": "9876543210"
}
```

---

### Create Walk-in Order
Create a walk-in order (stall operator only).

**Endpoint**: `POST /orders/walkin`

**Request Body**:
```json
{
  "stallId": 1,
  "items": [
    {
      "menuItemId": 2,
      "quantity": 3
    }
  ]
}
```

**Response** (201 Created):
```json
{
  "id": 124,
  "tokenNumber": 16,
  "stallName": "South Indian Stall",
  "orderType": "WALKIN",
  "totalAmount": 90.00,
  "orderStatus": "PREPARING",
  "paymentStatus": "COMPLETED",
  "estimatedTime": "2024-10-09T13:50:00",
  "items": [
    {
      "itemName": "Idli Sambar",
      "quantity": 3,
      "price": 30.00
    }
  ],
  "createdAt": "2024-10-09T13:35:00"
}
```

---

### Get Order by ID
Retrieve order details by order ID.

**Endpoint**: `GET /orders/{orderId}`

**Parameters**:
- `orderId` (path) - Order ID

**Response** (200 OK):
```json
{
  "id": 123,
  "tokenNumber": 15,
  "stallName": "South Indian Stall",
  "orderType": "ONLINE",
  "totalAmount": 110.00,
  "orderStatus": "PREPARING",
  "paymentStatus": "COMPLETED",
  "estimatedTime": "2024-10-09T13:45:00",
  "items": [...],
  "createdAt": "2024-10-09T13:30:00"
}
```

---

### Get Active Orders by Stall
Get all active orders for a stall (for dashboard).

**Endpoint**: `GET /orders/stall/{stallId}/active`

**Parameters**:
- `stallId` (path) - Stall ID
- `statuses` (query, optional) - Comma-separated status list (default: PENDING,PREPARING,READY)

**Response** (200 OK):
```json
[
  {
    "id": 123,
    "tokenNumber": 15,
    "stallName": "South Indian Stall",
    "orderType": "ONLINE",
    "totalAmount": 110.00,
    "orderStatus": "PREPARING",
    "items": [...],
    "studentName": "John Doe",
    "studentPhone": "9876543210"
  }
]
```

---

### Update Order Status
Update the status of an order (stall operator).

**Endpoint**: `PUT /orders/{orderId}/status`

**Parameters**:
- `orderId` (path) - Order ID

**Request Body**:
```json
{
  "status": "READY"
}
```

**Valid Statuses**: `PENDING`, `PREPARING`, `READY`, `COMPLETED`, `CANCELLED`

**Response** (200 OK):
```json
{
  "id": 123,
  "tokenNumber": 15,
  "orderStatus": "READY",
  ...
}
```

---

### Track Order by Token
Track order using token number and stall ID.

**Endpoint**: `GET /orders/track/{tokenNumber}/stall/{stallId}`

**Parameters**:
- `tokenNumber` (path) - Token number
- `stallId` (path) - Stall ID

**Response** (200 OK):
```json
{
  "id": 123,
  "tokenNumber": 15,
  "stallName": "South Indian Stall",
  "orderStatus": "READY",
  "estimatedTime": "2024-10-09T13:45:00",
  ...
}
```

---

## 💳 Payment APIs

### Create Payment Order
Create a Razorpay order for payment.

**Endpoint**: `POST /payment/create-order`

**Request Body**:
```json
{
  "orderId": 123
}
```

**Response** (200 OK):
```json
{
  "razorpayOrderId": "order_MxAbCdEfGhIjK",
  "amount": 110.00,
  "currency": "INR",
  "orderId": 123
}
```

---

### Verify Payment
Verify Razorpay payment signature after payment.

**Endpoint**: `POST /payment/verify`

**Request Body**:
```json
{
  "razorpayOrderId": "order_MxAbCdEfGhIjK",
  "razorpayPaymentId": "pay_NyOpQrStUvWxY",
  "razorpaySignature": "abcdef123456...",
  "orderId": 123
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "order": {
    "id": 123,
    "paymentStatus": "COMPLETED",
    "orderStatus": "PREPARING",
    ...
  }
}
```

**Response** (400 Bad Request - if verification fails):
```json
{
  "success": false,
  "message": "Payment verification failed"
}
```

---

## 🔌 WebSocket Endpoints

### Connection
**URL**: `ws://localhost:8080/ws`

**Protocol**: SockJS + STOMP

### Subscribe to Topics

#### New Orders for Stall
Subscribe to receive new orders for a specific stall.

**Topic**: `/topic/stall/{stallId}/orders`

**Message Format**:
```json
{
  "id": 125,
  "tokenNumber": 17,
  "orderType": "ONLINE",
  "totalAmount": 75.00,
  "orderStatus": "PREPARING",
  ...
}
```

#### Order Status Updates
Subscribe to receive status updates for a specific order.

**Topic**: `/topic/order/{orderId}/status`

**Message Format**:
```json
{
  "id": 123,
  "orderStatus": "READY",
  "estimatedTime": "2024-10-09T13:45:00",
  ...
}
```

---

## 📊 Status Enums

### Order Status
- `PENDING` - Order created, waiting for payment/preparation
- `PREPARING` - Order is being prepared
- `READY` - Order is ready for collection
- `COMPLETED` - Order has been collected
- `CANCELLED` - Order was cancelled

### Payment Status
- `PENDING` - Payment not yet completed
- `COMPLETED` - Payment successful
- `FAILED` - Payment failed

### Order Type
- `ONLINE` - Order placed online via student portal
- `WALKIN` - Order placed by stall operator for walk-in customer

---

## 🔒 Error Responses

### 400 Bad Request
```json
{
  "timestamp": "2024-10-09T13:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/orders/create"
}
```

### 404 Not Found
```json
{
  "timestamp": "2024-10-09T13:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Order not found with id: 999",
  "path": "/api/orders/999"
}
```

### 500 Internal Server Error
```json
{
  "timestamp": "2024-10-09T13:30:00",
  "status": 500,
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "path": "/api/orders/create"
}
```

---

## 🧪 Testing Examples

### Using cURL

#### Get All Stalls
```bash
curl http://localhost:8080/api/menu/stalls
```

#### Create Online Order
```bash
curl -X POST http://localhost:8080/api/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "stallId": 1,
    "studentName": "Test User",
    "studentPhone": "9876543210",
    "items": [{"menuItemId": 1, "quantity": 2}]
  }'
```

#### Update Order Status
```bash
curl -X PUT http://localhost:8080/api/orders/123/status \
  -H "Content-Type: application/json" \
  -d '{"status": "READY"}'
```

### Using JavaScript (Axios)

#### Get Menu Items
```javascript
import axios from 'axios';

const response = await axios.get('http://localhost:8080/api/menu/stall/1/items');
console.log(response.data);
```

#### Create Order
```javascript
const orderData = {
  stallId: 1,
  studentName: "Test User",
  studentPhone: "9876543210",
  items: [{ menuItemId: 1, quantity: 2 }]
};

const response = await axios.post('http://localhost:8080/api/orders/create', orderData);
console.log(response.data);
```

---

## 📝 Notes

1. **Authentication**: Currently not implemented. In production, add JWT authentication for stall endpoints.

2. **Rate Limiting**: Not implemented. Consider adding rate limiting in production.

3. **CORS**: Configured to allow `http://localhost:3000`. Update for production domains.

4. **Payment**: Uses Razorpay test mode. Replace with production keys for live deployment.

5. **WebSocket**: Automatic reconnection handled by client-side implementation.

---

**For complete system documentation, see [README.md](README.md)**
