// server.js
// Entry point for the Express backend.
// Responsibilities: load config, set up middleware, mount routes, start listening.

require('dotenv').config(); // must be first so env vars are available everywhere

const express = require('express');
const cors = require('cors');
const weatherRouter = require('./routes/weather');
const forecastRouter = require('./routes/forecast');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---

// Allow requests from our React dev server.
// In production you'd lock this down to your actual frontend domain.
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
}));

app.use(express.json());

// Simple request logger — handy during development and viva demos
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// --- Routes ---

app.use('/api/weather', weatherRouter);
app.use('/api/forecast', forecastRouter);

// Health check — useful to quickly confirm the server is running
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// 404 handler for any route that doesn't match
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// Global error handler — must come after all routes
app.use(errorHandler);

// --- Start ---

app.listen(PORT, () => {
  console.log(`Weather API server running on http://localhost:${PORT}`);
  console.log(`API key loaded: ${process.env.OPENWEATHER_API_KEY ? 'yes' : 'NO — check your .env file'}`);
});
