const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { requireAuth, getJwtSecret } = require('../middleware/auth');

const router = express.Router();

function signToken(user) {
  return jwt.sign({ userId: user._id, role: user.role }, getJwtSecret(), {
    expiresIn: '7d',
  });
}

function serializeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    enrollmentNumber: user.enrollmentNumber,
    createdAt: user.createdAt,
  };
}

// POST /api/auth/register (Student Registration)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, department = '', enrollmentNumber = '' } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Full name is required.' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: 'student',
      department: department.trim(),
      enrollmentNumber: enrollmentNumber.trim(),
    });

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: serializeUser(user),
    });
  } catch (err) {
    return res.status(500).json({ message: 'Registration failed.', error: err.message });
  }
});

// POST /api/auth/login (Student & Admin Login)
router.post('/login', async (req, res) => {
  try {
    const { email, password, expectedRole } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (expectedRole && user.role !== expectedRole) {
      return res.status(403).json({
        message:
          expectedRole === 'admin'
            ? 'This account does not have administrator access.'
            : 'Please use the Admin Login portal for administrator accounts.',
      });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: serializeUser(user),
    });
  } catch (err) {
    return res.status(500).json({ message: 'Login failed.', error: err.message });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: serializeUser(req.user) });
});

// PUT /api/auth/profile
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { name, department, enrollmentNumber } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Name cannot be empty.' });
    }
    const updated = await User.findByIdAndUpdate(
      req.user._id,
      {
        name: name.trim(),
        department: (department || '').trim(),
        enrollmentNumber: (enrollmentNumber || '').trim(),
      },
      { new: true }
    );
    return res.json({ user: serializeUser(updated) });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update profile.' });
  }
});

module.exports = router;
