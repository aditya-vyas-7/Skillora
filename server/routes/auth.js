const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authenticate, JWT_SECRET } = require('../middleware/auth');

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = db.getUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const isMatch = bcrypt.compareSync(password, user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: '7d',
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    message: 'Logged in successfully',
    user: sanitizeUser(user),
    token,
  });
});

// Register
router.post('/register', (req, res) => {
  const { name, email, password, role = 'learner' } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const existing = db.getUserByEmail(email);
  if (existing) {
    return res.status(409).json({ error: 'Email is already registered' });
  }

  const saltRounds = 12;
  const passwordHash = bcrypt.hashSync(password, saltRounds);

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email,
    passwordHash,
    role: role === 'creator' ? 'creator' : 'learner',
    avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=250&q=80`,
    title: role === 'creator' ? 'Content Creator & Educator' : 'Learner',
    location: 'India',
    learningStreak: 1,
    enrolledCourses: [],
    wishlist: [],
    createdAt: new Date().toISOString(),
  };

  db.addUser(newUser);

  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, {
    expiresIn: '7d',
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    message: 'Registered successfully',
    user: sanitizeUser(newUser),
    token,
  });
});

// Switch role (Seamless preview between Learner, Creator, Admin)
router.post('/switch-role', authenticate, (req, res) => {
  const { role } = req.body;
  if (!['learner', 'creator', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role. Must be learner, creator, or admin' });
  }

  let targetUserId = req.user.id;
  if (role === 'creator') targetUserId = 'usr_creator';
  else if (role === 'admin') targetUserId = 'usr_admin';
  else targetUserId = 'usr_learner';

  const user = db.getUserById(targetUserId) || req.user;
  const updated = db.updateUser(user.id, { role });

  const token = jwt.sign({ id: updated.id, email: updated.email, role: updated.role }, JWT_SECRET, {
    expiresIn: '7d',
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    message: `Switched to ${role} role`,
    user: sanitizeUser(updated),
    token,
  });
});

// Current user profile
router.get('/me', authenticate, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const user = db.getUserById(req.user.id);
  res.json({
    user: sanitizeUser(user),
  });
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
