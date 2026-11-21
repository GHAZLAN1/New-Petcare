
const jwt = require('jsonwebtoken');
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
  fullName: user.fullName,
  email: user.email,
  role: user.role
});

// Validate registration information
function validateRegister({ fullName, email, password }) {
  const errors = {};

  if (!fullName || fullName.trim().length < 3) {
    errors.fullName = 'Name must be at least 3 characters.';
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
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

    const { fullName, password } = req.body;
    const email = req.body.email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).send({
        message: 'User already exists.'
      });
    }

    // Demo only: store the dummy account password as entered
    const newUser = new User({
      fullName: fullName.trim(),
      email,
      password: password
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

    // Demo only: compare the entered password directly
    if (password !== user.password) {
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
