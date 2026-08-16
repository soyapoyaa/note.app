const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const taskRoute = require('./routes/NoteRoute');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ----
app.use(cors());
app.use(express.json()); // safely parses incoming JSON request bodies

// ---- Build interface (served at http://localhost:PORT) ----
app.use(express.static(path.join(__dirname, 'public')));

// ---- Routes ----
app.use('/api/tasks', taskRoute);

// Catch-all for unmatched routes
app.use((req, res, next) => {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ---- Global error handler (must be registered LAST) ----
app.use(errorHandler);

// ---- Database connection + server start ----
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });
