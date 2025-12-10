const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

const tasks = [ 
    { id: 1, name: 'JavaScript', topic: 'Frontend', completed: false },
    { id: 2, name: 'ReactJS', topic: 'App Building',  completed: true },
    { id: 3, name: 'NodeJS', topic: 'Backend', completed: false },
]

app.get('/', (req, res) => {
    res.send('Hello, We ARE LIVE!');
});

app.get('/api/me', (req, res) => {
    res.send('<h1> My name is Ibrahim Ilias</h1>')
});

app.get('/api/tasks', (req, res) => {
    res.status(200).json({message: "Tasks retrieved successfully", data: tasks });
});

app.get('/api/task/:id', (req, res) => {
    const id = req.params.id;
    const task = tasks.find(task => task.id === parseInt(id));
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    } 
    res.status(200).json(task);
});

app.post('/api/new-task', (req, res) => {
    // get all data from the request body 
    const {name, description} = req.body;
    if (!name || !description) {
        return res.status(400).json({ message: "Name and description are required" });
    }
    const newTask = {
        id: tasks.length + 1,
        name,
        description,
    };
    tasks.push(newTask);
    res.status(201).json({ message: "Task created successfully", data: tasks });
});

app.put('/api/update-task/:id', (req, res) => {
    const id = req.params.id;
    const task = tasks.find(task => task.id === parseInt(id));
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }   
    const {name, description, completed} = req.body;
    if (name) task.name = name;
    if (description) task.description = description;
    if (completed !== undefined) task.completed = completed;
    res.status(200).json({ message: "Task updated successfully", data: task });
});

app.delete('/api/delete-task/:id', (req, res) => {
    const id = req.params.id;
    const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }   
    tasks.splice(taskIndex, 1);
    res.status(200).json({ message: "Task deleted successfully", data: tasks });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});