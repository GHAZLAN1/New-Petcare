require('dotenv').config({
  path: require('path').join(__dirname, '.env')
});
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

// Create admin account
const createAdmin = require('./config/createAdmin');

// Routes
const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded pet images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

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
const conStr = process.env.MONGO_URI; 

// MongoDB connection
async function connectDB() {
  const { DBUSER, DBPASS, DBHOSTS, DBNAME } = process.env;

  if (!DBUSER || !DBPASS || !DBHOSTS || !DBNAME) {
    throw new Error(
      'Missing DBUSER, DBPASS, DBHOSTS or DBNAME in server/.env'
    );
  }

  const username = encodeURIComponent(DBUSER);
  const password = encodeURIComponent(DBPASS);

  const connectionString =
    `mongodb://${username}:${password}@${DBHOSTS}/${DBNAME}` +
    '?tls=true&authSource=admin&replicaSet=atlas-vfadgb-shard-0' +
    '&retryWrites=true&w=majority';

  await mongoose.connect(connectionString);

  console.log('Database connected successfully!');
}

// Start server after database connection
async function startServer() {
  try {
    await connectDB();

    await createAdmin();

    app.listen(PORT, () => {
      console.log(`PetCare server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Server startup failed:', err.message);
    process.exit(1);
  }
}

startServer();
