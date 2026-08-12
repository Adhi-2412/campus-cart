const express = require('express');
const pool = require('../config/db');
const { authMiddleware, vendorOrAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all products (with optional category filter)
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = `
      SELECT p.*, s.store_name 
      FROM products p 
      JOIN stores s ON p.store_id = s.id 
      WHERE s.status = 'approved'
    `;
    const params = [];

    if (category) {
      query += ' AND p.category = ?';
      params.push(category);
    }
    if (search) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY p.created_at DESC';

    const [products] = await pool.query(query, params);
    res.json(products);
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

// Get categories list (must be before /:id)
router.get('/meta/categories', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT DISTINCT category FROM products ORDER BY category');
    res.json(rows.map(r => r.category));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const [products] = await pool.query(
      `SELECT p.*, s.store_name, s.address as store_address 
       FROM products p JOIN stores s ON p.store_id = s.id WHERE p.id = ?`,
      [req.params.id]
    );
    if (products.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(products[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product' });
  }
});

// Add new product (vendor/admin only)
router.post('/', authMiddleware, vendorOrAdmin, async (req, res) => {
  try {
    const { name, description, price, mrp, category, stock, image_url } = req.body;

    // Get vendor's store
    const [stores] = await pool.query('SELECT id FROM stores WHERE user_id = ?', [req.user.id]);
    if (stores.length === 0 && req.user.role !== 'admin') {
      return res.status(400).json({ message: 'No store found for this vendor' });
    }

    const storeId = stores[0]?.id || req.body.store_id;
    if (!storeId) {
      return res.status(400).json({ message: 'Store ID required' });
    }

    const [result] = await pool.query(
      'INSERT INTO products (store_id, name, description, price, mrp, category, stock, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [storeId, name, description, price, mrp, category, stock || 0, image_url || '']
    );

    res.status(201).json({ message: 'Product added', productId: result.insertId });
  } catch (err) {
    console.error('Add product error:', err);
    res.status(500).json({ message: 'Failed to add product' });
  }
});

// Update product
router.put('/:id', authMiddleware, vendorOrAdmin, async (req, res) => {
  try {
    const { name, description, price, mrp, category, stock, image_url } = req.body;
    await pool.query(
      'UPDATE products SET name=?, description=?, price=?, mrp=?, category=?, stock=?, image_url=? WHERE id=?',
      [name, description, price, mrp, category, stock, image_url, req.params.id]
    );
    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product' });
  }
});

// Delete product
router.delete('/:id', authMiddleware, vendorOrAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product' });
  }
});

module.exports = router;
