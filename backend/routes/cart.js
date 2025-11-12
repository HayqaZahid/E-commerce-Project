const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// In-memory cart (you can enhance this with MongoDB)
const carts = {};

router.get('/', auth, (req, res) => {
  res.json(carts[req.user.id] || []);
});

router.post('/add', auth, (req, res) => {
  const { productId, quantity, price, name } = req.body;
  if (!carts[req.user.id]) carts[req.user.id] = [];
  
  const existing = carts[req.user.id].find(item => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    carts[req.user.id].push({ productId, quantity, price, name });
  }
  res.json(carts[req.user.id]);
});

router.delete('/remove/:productId', auth, (req, res) => {
  if (carts[req.user.id]) {
    carts[req.user.id] = carts[req.user.id].filter(item => item.productId !== req.params.productId);
  }
  res.json(carts[req.user.id] || []);
});

module.exports = router;