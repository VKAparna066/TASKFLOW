const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'taskflow_secret_key_2024';

app.use(cors());
app.use(express.json());

// In-memory storage
const users = [];
const tasks = [];

// Seed a demo user
(async () => {
  const hash = await bcrypt.hash('demo123', 10);
  users.push({ id: uuidv4(), email: 'demo@taskflow.com', password: hash, name: 'Demo User' });
})();

// Auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// --- AUTH ROUTES ---
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already in use' });
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, password: hashed };
  users.push(user);
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// --- TASK ROUTES ---
app.get('/api/tasks', auth, (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.user.id);
  res.json(userTasks);
});

app.post('/api/tasks', auth, (req, res) => {
  const { title, description, priority, dueDate, category } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const task = {
    id: uuidv4(),
    userId: req.user.id,
    title,
    description: description || '',
    priority: priority || 'medium',
    status: 'todo',
    category: category || 'General',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/api/tasks/:id', auth, (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks[idx] = { ...tasks[idx], ...req.body, id: tasks[idx].id, userId: tasks[idx].userId, updatedAt: new Date().toISOString() };
  res.json(tasks[idx]);
});

app.delete('/api/tasks/:id', auth, (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(idx, 1);
  res.json({ message: 'Task deleted' });
});

app.get('/api/tasks/stats', auth, (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.user.id);
  res.json({
    total: userTasks.length,
    todo: userTasks.filter(t => t.status === 'todo').length,
    inprogress: userTasks.filter(t => t.status === 'inprogress').length,
    done: userTasks.filter(t => t.status === 'done').length
  });
});

app.listen(PORT, () => console.log(`TaskFlow API running on port ${PORT}`));
