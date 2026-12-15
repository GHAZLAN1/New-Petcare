const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/admin', require('./routes/admin'));

// Catch-all error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send({ message: 'Server error. Please try again.' });
});

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  console.error('Missing JWT_SECRET in server/.env');
  process.exit(1);
}

connectDB()
  .then(() => app.listen(PORT, () => console.log('Server connected at port no ' + PORT)))
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });
