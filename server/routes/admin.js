const router = require('express').Router();
const auth = require('../middleware/auth');
const { getDashboard } = require('../controllers/adminController');

// Authentication first, then check the account role.
router.get('/dashboard', auth, (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Administrator access required.' });
  }
  next();
}, getDashboard);

module.exports = router;
