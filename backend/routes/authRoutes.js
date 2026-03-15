const express = require('express');
const router = express.Router();
const { register, login, getMe, updateRole } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/role', protect, updateRole);

module.exports = router;
