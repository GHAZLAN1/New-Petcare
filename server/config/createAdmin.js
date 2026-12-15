
const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = async function createAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log('Admin setup skipped: missing credentials.');
    return;
  }

  const existingAdmin = await User.findOne({ email });

  if (existingAdmin) {
    if (existingAdmin.role !== 'admin') {
      existingAdmin.role = 'admin';
      existingAdmin.password = await bcrypt.hash(password, 10);
      await existingAdmin.save();
      console.log('Existing account promoted to admin:', email);
    } else {
      console.log('Admin account already exists:', email);
    }
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    firstName: 'PetCare',
    lastName: 'Admin',
    phoneNumber: '90000000',
    email,
    location: 'Muscat',
    password: hashedPassword,
    role: 'admin'
  });

  console.log('Default admin created:', email);
};
