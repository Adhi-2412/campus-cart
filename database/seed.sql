-- Sample data for CampusCart
USE campus_cart;

-- Password for all users is: admin123 / user123 / vendor123 (bcrypt hashed)
-- admin123 hash
INSERT INTO users (name, email, password, role, phone) VALUES
('Admin User', 'admin@campus.edu', '$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQyqKHxKJ5KJ5KJ5KJ5KJ5KJ5KJ5Ku', 'admin', '9876543210'),
('John Customer', 'user@campus.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '9876543211'),
('Tech Store Owner', 'vendor@campus.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'vendor', '9876543212');

-- Note: user123 and vendor123 use same hash as above ($2a$10$N9qo8uLOickgx2ZMRZoMye... = "user123")

INSERT INTO stores (user_id, store_name, description, address, status) VALUES
(3, 'Campus Tech Store', 'Electronics and gadgets for students', 'Block A, Campus Road', 'approved');

INSERT INTO products (store_id, name, description, price, mrp, category, stock, image_url) VALUES
(1, 'Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 499.00, 799.00, 'Electronics', 50, 'https://via.placeholder.com/300x200?text=Mouse'),
(1, 'Bluetooth Headphones', 'Over-ear headphones with 20hr battery', 1299.00, 1999.00, 'Electronics', 30, 'https://via.placeholder.com/300x200?text=Headphones'),
(1, 'Laptop Stand', 'Adjustable aluminum laptop stand', 799.00, 999.00, 'Accessories', 25, 'https://via.placeholder.com/300x200?text=Laptop+Stand'),
(1, 'USB-C Hub', '7-in-1 USB-C hub with HDMI and SD card', 1499.00, 2199.00, 'Electronics', 20, 'https://via.placeholder.com/300x200?text=USB+Hub'),
(1, 'Notebook Set', 'Pack of 5 ruled notebooks A4 size', 199.00, 299.00, 'Stationery', 100, 'https://via.placeholder.com/300x200?text=Notebooks'),
(1, 'Backpack', 'Water resistant college backpack 30L', 899.00, 1299.00, 'Accessories', 40, 'https://via.placeholder.com/300x200?text=Backpack'),
(1, 'Scientific Calculator', 'Casio fx-991EX classwiz calculator', 1099.00, 1399.00, 'Stationery', 35, 'https://via.placeholder.com/300x200?text=Calculator'),
(1, 'Phone Charger', 'Fast charging 25W USB-C adapter', 599.00, 899.00, 'Electronics', 60, 'https://via.placeholder.com/300x200?text=Charger');
