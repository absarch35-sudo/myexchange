const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));  // ← ye line add karo (admin.html serve karne ke liye)

mongoose.connect('mongodb://localhost:27017/crypto_exchange');

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword });
    await user.save();
    res.json({ success: true, message: 'User created', username });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: 'User not found' });
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: 'Invalid password' });
    
    const token = jwt.sign({ id: user._id, role: user.role }, 'secretkey');
    res.json({ success: true, token, role: user.role });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all users (admin only)
app.get('/api/users', async (req, res) => {
  const users = await User.find({}, '-password');
  res.json(users);
});

// Update user balance (admin only)
app.post('/api/users/balance', async (req, res) => {
  const { username, amount } = req.body;
  await User.updateOne({ username }, { balance: amount });
  res.json({ success: true, message: 'Balance updated' });
});

// Make user admin
app.patch('/api/make-admin/:username', async (req, res) => {
  await User.updateOne({ username: req.params.username }, { role: 'admin' });
  res.json({ success: true });
});

// Delete user
app.delete('/api/users/:username', async (req, res) => {
  await User.deleteOne({ username: req.params.username });
  res.json({ success: true });
});

app.get('/', (req, res) => res.send('Crypto Exchange API Running'));

app.listen(5000, () => console.log('Server on port 5000'));