const mongoose = require('mongoose');

// Builds the Atlas connection string from .env (same idea as PostIT, but no
// username/password written inside the code).
module.exports = async function connectDB() {
  const { DBUSER, DBPASS, DBHOST, DBNAME } = process.env;
  if (!DBUSER || !DBPASS || !DBHOST || !DBNAME) {
    throw new Error('Missing DBUSER, DBPASS, DBHOST or DBNAME in server/.env');
  }
  const conStr = `mongodb+srv://${encodeURIComponent(DBUSER)}:${encodeURIComponent(DBPASS)}@${DBHOST}/${DBNAME}?retryWrites=true&w=majority`;
  await mongoose.connect(conStr);
  console.log('Database connected..');
};
