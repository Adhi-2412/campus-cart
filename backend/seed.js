require('dotenv').config();
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const pool = require('./config/db');

async function seed() {
  try {
    // Run schema
    const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
    const statements = schema.split(';').filter(s => s.trim());
    for (const stmt of statements) {
      if (stmt.trim()) await pool.query(stmt);
    }
    console.log('Schema created');

    // Hash passwords
    const adminPass = await bcrypt.hash('admin123', 10);
    const userPass = await bcrypt.hash('user123', 10);

    // Insert users
    await pool.query('DELETE FROM order_items');
    await pool.query('DELETE FROM orders');
    await pool.query('DELETE FROM cart_items');
    await pool.query('DELETE FROM products');
    await pool.query('DELETE FROM stores');
    await pool.query('DELETE FROM users');

    const [admin] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      ['Admin User', 'admin@campus.edu', adminPass, 'admin', '9876543210']
    );
    const [customer] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      ['John Customer', 'user@campus.edu', userPass, 'customer', '9876543211']
    );
    const [vendor] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      ['Tech Store Owner', 'vendor@campus.edu', userPass, 'vendor', '9876543212']
    );

    const vendorId = vendor.insertId;

    const [store] = await pool.query(
      'INSERT INTO stores (user_id, store_name, description, address, status) VALUES (?, ?, ?, ?, ?)',
      [vendorId, 'Campus Tech Store', 'Electronics and gadgets for students', 'Block A, Campus Road', 'approved']
    );

    const storeId = store.insertId;

    const products = [
      ['Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 499, 799, 'Electronics', 50],
      ['Bluetooth Headphones', 'Over-ear headphones with 20hr battery', 1299, 1999, 'Electronics', 30],
      ['Laptop Stand', 'Adjustable aluminum laptop stand', 799, 999, 'Accessories', 25],
      ['USB-C Hub', '7-in-1 USB-C hub with HDMI and SD card', 1499, 2199, 'Electronics', 20],
      ['Notebook Set', 'Pack of 5 ruled notebooks A4 size', 199, 299, 'Stationery', 100],
      ['Backpack', 'Water resistant college backpack 30L', 899, 1299, 'Accessories', 40],
      ['Scientific Calculator', 'Casio fx-991EX classwiz calculator', 1099, 1399, 'Stationery', 35],
      ['Phone Charger', 'Fast charging 25W USB-C adapter', 599, 899, 'Electronics', 60]
    ];

    for (const [name, desc, price, mrp, cat, stock] of products) {
      await pool.query(
        'INSERT INTO products (store_id, name, description, price, mrp, category, stock, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [storeId, name, desc, price, mrp, cat, stock, `https://via.placeholder.com/300x200?text=${encodeURIComponent(name)}`]
      );
    }

    console.log('Database seeded successfully!');
    console.log('Login credentials:');
    console.log('  Admin:   admin@campus.edu / admin123');
    console.log('  Customer: user@campus.edu / user123');
    console.log('  Vendor:  vendor@campus.edu / user123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
