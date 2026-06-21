const router = require('express').Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// GET all (public) with optional search/category filter
router.get('/', async (req, res) => {
  try {
    const query = {};
    if (req.query.category) query.category = req.query.category;
    if (req.query.search) query.name = { $regex: req.query.search, $options: 'i' };
    res.json(await Product.find(query).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// GET single (public)
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// CREATE (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const p = await Product.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// UPDATE (admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// DELETE (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
