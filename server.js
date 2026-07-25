const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Import routes
const eventRoutes = require('./routes/eventRoutes');
const regRoutes = require('./routes/regRoutes');

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Body Parser Middleware (to read JSON bodies in requests)
app.use(express.json());

// API Routes
app.use('/api/events', eventRoutes);
app.use('/api/registrations', regRoutes);

// Root Health Check Route
app.get('/', (req, res) => {
  res.send('Event Registration API is running...');
});

// Fallback Route for Undefined Paths
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
