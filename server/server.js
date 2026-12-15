
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const createAdmin = require('./config/createAdmin');

// Routes
const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('PetCare API is running...');
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB, create admin, then start server
connectDB()
  .then(async () => {
    await createAdmin();

    app.listen(PORT, () => {
      console.log(`PetCare server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });
