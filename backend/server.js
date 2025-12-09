const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

dotenv.config();
const app = express();

// DB connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Simple fake user middleware (for assignment/demo)
app.use((req, res, next) => {
  // In real app, decode JWT or session; here we just simulate user
  req.user = {
    id: '000000000000000000000001', // dummy, only for client UI; backend uses explicit userId in body
    role: req.headers['x-admin'] === 'true' ? 'admin' : 'user'
  };
  next();
});

// Routes
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/bookings', bookingRoutes);

// 404 + Error handler
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
