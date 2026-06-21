const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// Place order
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!items?.length) return res.status(400).json({ message: 'Cart is empty' });

    let totalAmount = 0;
    const orderItems = [];
    for (const item of items) {
      const p = await Product.findById(item.product);
      if (!p) return res.status(404).json({ message: `Product not found: ${item.product}` });
      if (p.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${p.name}` });
      orderItems.push({ product: p._id, name: p.name, price: p.price, quantity: item.quantity });
      totalAmount += p.price * item.quantity;
      p.stock -= item.quantity;
      await p.save();
    }

    const order = await Order.create({ user: req.user._id, items: orderItems, totalAmount, shippingAddress, paymentMethod: paymentMethod || 'COD' });
    res.status(201).json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// My orders
router.get('/my', protect, async (req, res) => {
  try {
    res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// All orders (admin)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Single order
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Access denied' });
    res.json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Update status (admin)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
