-- CANTEEN QUEUE MANAGEMENT SYSTEM - DATABASE SCHEMA

-- STALLS TABLE
CREATE TABLE stalls (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    capacity INT DEFAULT 12 NOT NULL,
    avg_prep_time INT DEFAULT 8 NOT NULL, -- minutes
    is_online_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- MENU_ITEMS TABLE
CREATE TABLE menu_items (
    id BIGSERIAL PRIMARY KEY,
    stall_id BIGINT NOT NULL REFERENCES stalls(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(7,2) NOT NULL CHECK (price >= 0),
    prep_time INT DEFAULT 5 NOT NULL, -- minutes
    is_available BOOLEAN DEFAULT TRUE,
    image_url VARCHAR(255),
    category VARCHAR(50), -- e.g., 'snacks', 'beverages', 'meals'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_menu_item UNIQUE(stall_id, name)
);

-- ORDERS TABLE
CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    stall_id BIGINT NOT NULL REFERENCES stalls(id),
    token_number INT NOT NULL,
    order_type VARCHAR(20) NOT NULL CHECK (order_type IN ('ONLINE', 'WALKIN')),
    student_phone VARCHAR(15),
    student_name VARCHAR(100),
    total_amount NUMERIC(8,2) NOT NULL CHECK (total_amount >= 0),
    payment_id VARCHAR(100),
    razorpay_order_id VARCHAR(100),
    payment_status VARCHAR(20) NOT NULL CHECK (payment_status IN ('PENDING', 'COMPLETED', 'FAILED')),
    order_status VARCHAR(20) NOT NULL CHECK (order_status IN ('PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED')),
    estimated_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_daily_token UNIQUE(stall_id, token_number, DATE(created_at))
);

-- ORDER_ITEMS TABLE
CREATE TABLE order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id BIGINT NOT NULL REFERENCES menu_items(id),
    quantity INT NOT NULL CHECK (quantity > 0),
    item_price NUMERIC(7,2) NOT NULL CHECK (item_price >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES for query performance
CREATE INDEX idx_orders_stall_status ON orders(stall_id, order_status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_menu_items_stall ON menu_items(stall_id, is_available);
