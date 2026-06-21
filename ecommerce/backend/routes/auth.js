const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email already in use' });
    const user = await User.create({ name, email, password, role: role || 'user' });
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: sign(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: sign(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// Profile
router.get('/profile', protect, (req, res) => res.json(req.user));

module.exports = router;
