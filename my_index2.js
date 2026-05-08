// index.js

const express = require('express');
const app = express();

app.use(express.json());

// Endpoint 1 - Home Route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Express Server'
    });
});

// Endpoint 2 - Get Users
app.get('/users', (req, res) => {
    const users = [
        { id: 1, name: 'Behzad' },
        { id: 2, name: 'Ali' },
        { id: 3, name: 'Ahmed' }
    ];

    res.json(users);
});

// Endpoint 3 - Create User
app.post('/users', (req, res) => {
    const { name } = req.body;

    res.json({
        message: 'User created successfully',
        user: {
            id: Date.now(),
            name: name
        }
    });
});

// Server Start
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
