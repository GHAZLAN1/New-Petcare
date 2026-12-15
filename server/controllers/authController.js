
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');

// Generate login token
const sign = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// Return user information without exposing the password
const publicUser = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  fullName: `${user.firstName} ${user.lastName}`,
  phoneNumber: user.phoneNumber,
  email: user.email,
  location: user.location,
  role: user.role
});

// Validate registration information
function validateRegister({
  firstName,
  lastName,
  phoneNumber,
  email,
  location,
  password,
  confirmPassword
}) {
  const errors = {};

  if (!firstName || firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters.';
  }

  if (!lastName || lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.';
  }

  if (!phoneNumber || !/^[0-9+ ]{8,15}$/.test(phoneNumber)) {
    errors.phoneNumber = 'Enter a valid phone number.';
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const locations = [
    'Muscat',
    'Dhofar',
    'Musandam',
    'Al Buraimi',
    'Ad Dakhiliyah',
    'Ad Dhahirah',
    'Al Batinah North',
    'Al Batinah South',
    'Ash Sharqiyah North',
    'Ash Sharqiyah South',
    'Al Wusta'
  ];

  if (!location || !locations.includes(location)) {
    errors.location = 'Please select a valid governorate.';
  }

  if (
    !password ||
    password.length < 8 ||
    !/[A-Za-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    errors.password =
      'Password needs 8+ characters with at least one letter and one number.';
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const errors = validateRegister(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).send({
        message: Object.values(errors)[0],
        errors
      });
    }

    const {
      firstName,
      lastName,
      phoneNumber,
      location,
      password
    } = req.body;

    const email = req.body.email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).send({
        message: 'User already exists.'
      });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phoneNumber: phoneNumber.trim(),
      email,
      location,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).send({
      message: 'User Registered Successfully'
    });

  } catch (error) {
    console.error(error);

    res.status(500).send({
      message: 'Server error. Please try again.'
    });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        message: 'Enter your email and password.'
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(404).send({
        message: 'User not found'
      });
    }

    // Check whether the stored password is hashed
    const isHashedPassword = /^\$2[aby]\$/.test(user.password);

    let passwordIsCorrect = false;

    if (isHashedPassword) {
      // Compare the entered password with its stored hash
      passwordIsCorrect = await bcrypt.compare(
        password,
        user.password
      );
    } else if (password === user.password) {
      // Upgrade an older plain-text password after successful login
      passwordIsCorrect = true;
      user.password = await bcrypt.hash(password, 10);
      await user.save();
    }

    if (!passwordIsCorrect) {
      return res.status(401).send({
        message: 'Invalid Credentials'
      });
    }

    res.send({
      user: publicUser(user),
      token: sign(user),
      message: 'success'
    });

  } catch (error) {
    console.error(error);

    res.status(500).send({
      message: 'Server error. Please try again.'
    });
  }
};
