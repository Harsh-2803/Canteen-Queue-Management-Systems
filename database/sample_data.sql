-- SAMPLE DATA FOR CANTEEN QUEUE MANAGEMENT SYSTEM

-- Insert 3 stalls
INSERT INTO stalls (name, capacity, avg_prep_time) VALUES 
('South Indian Stall', 12, 8),
('North Indian Stall', 10, 10),
('Beverages & Snacks', 15, 5);

-- Insert menu items (5 per stall)

-- South Indian Stall (stall_id = 1)
INSERT INTO menu_items (stall_id, name, price, prep_time, category) VALUES 
(1, 'Masala Dosa', 45.00, 8, 'meals'),
(1, 'Idli Sambar', 30.00, 5, 'meals'),
(1, 'Medu Vada', 25.00, 6, 'snacks'),
(1, 'Upma', 35.00, 5, 'meals'),
(1, 'Filter Coffee', 20.00, 3, 'beverages');

-- North Indian Stall (stall_id = 2)
INSERT INTO menu_items (stall_id, name, price, prep_time, category) VALUES 
(2, 'Chole Bhature', 60.00, 12, 'meals'),
(2, 'Paneer Paratha', 50.00, 10, 'meals'),
(2, 'Samosa', 15.00, 5, 'snacks'),
(2, 'Aloo Paratha', 40.00, 8, 'meals'),
(2, 'Masala Chai', 15.00, 3, 'beverages');

-- Beverages & Snacks (stall_id = 3)
INSERT INTO menu_items (stall_id, name, price, prep_time, category) VALUES 
(3, 'Vada Pav', 20.00, 4, 'snacks'),
(3, 'Sandwich', 35.00, 5, 'snacks'),
(3, 'Cold Coffee', 40.00, 4, 'beverages'),
(3, 'Fresh Juice', 45.00, 5, 'beverages'),
(3, 'Maggi', 30.00, 6, 'meals');
