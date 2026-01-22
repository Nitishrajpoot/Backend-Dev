const express = require('express');
const app = express();

app.use(express.json()); // to read JSON body

let todos = [];
let idCounter = 1;

/**
 * CREATE a new todo
 */
app.post('/todos', (req, res) => {
    const todo = {
        id: idCounter++,
        title: req.body.title,
        completed: false
    };
    todos.push(todo);
    res.status(201).json(todo);
});

/**
 * READ all todos
 */
app.get('/todos', (req, res) => {
    res.json(todos);
});

/**
 * UPDATE a todo
 */
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todo.title = req.body.title ?? todo.title;
    todo.completed = req.body.completed ?? todo.completed;

    res.json(todo);
});

/**
 * DELETE a todo
 */
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.json({ message: "Todo deleted" });
});

/**
 * Start server
 */
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`TODO API running on port ${PORT}`);
});
