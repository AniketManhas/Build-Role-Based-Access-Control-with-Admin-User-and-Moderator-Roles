const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { verifyToken, authorizeRoles } = require('./src/middleware/auth');

const app = express();
app.use(bodyParser.json());

const SECRET_KEY = 'mysecretkey';

// In-memory users (for testing)
const users = [
  { id: 1, username: 'admin', password: bcrypt.hashSync('admin123', 8), role: 'Admin' },
  { id: 2, username: 'mod', password: bcrypt.hashSync('mod123', 8), role: 'Moderator' },
  { id: 3, username: 'user', password: bcrypt.hashSync('user123', 8), role: 'User' },
];

// Login route: issue JWT token
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const validPassword = bcrypt.compareSync(password, user.password);
  if (!validPassword) return res.status(401).json({ message: 'Invalid password' });

  const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ message: 'Login successful', token });
});

// Protected routes
app.get('/admin/dashboard', verifyToken, authorizeRoles('Admin'), (req, res) => {
  res.json({ message: 'Welcome to Admin Dashboard!' });
});

app.get('/moderator/manage', verifyToken, authorizeRoles('Moderator', 'Admin'), (req, res) => {
  res.json({ message: 'Moderator Management Section' });
});

app.get('/user/profile', verifyToken, authorizeRoles('User', 'Moderator', 'Admin'), (req, res) => {
  res.json({ message: 'User Profile Information' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
