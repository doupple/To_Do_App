var express = require('express');
var router = express.Router();

let todos = [];

// Get all todos
router.get('/todos', (req, res) => {
  res.json(todos);
});

// Add a todo
router.post('/todos', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text required' });
  const newTodo = { id: Date.now(), text };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

module.exports = router;
