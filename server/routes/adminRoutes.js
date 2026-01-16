const express = require('express');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const router = express.Router();

// @desc    Auth Admin & Get Token
// @route   POST /api/admin/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    // 1. Find the admin by username
    const admin = await Admin.findOne({ username });

    // 2. Check if admin exists AND password matches
    if (admin && (await admin.matchPassword(password))) {
      
      // 3. Create the "Digital Badge" (Token)
      const token = jwt.sign(
        { id: admin._id }, 
        process.env.JWT_SECRET || 'fallback_secret', 
        { expiresIn: '30d' }
      );

      res.json({
        _id: admin._id,
        username: admin.username,
        token: token,
      });
    } else {
      res.status(401).json({ message: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;