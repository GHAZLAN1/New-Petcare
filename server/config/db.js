
const mongoose = require('mongoose');

module.exports = async function connectDB() {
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
};
