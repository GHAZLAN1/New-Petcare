const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/reportController');
const upload = require('../middleware/upload');

router.get('/', c.getReports);
router.get('/mine', auth, c.getMyReports); // must come before '/:id'
router.get('/:id', c.getReport);
router.post('/', auth, upload.single('petImage'), c.createReport);
router.put('/:id', auth, upload.single('petImage'), c.updateReport);
router.delete('/:id', auth, c.deleteReport);

module.exports = router;
