const express = require('express');
const {
    getUserNotifications,
    markAsRead
} = require('../controllers/notificationController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

// Protect all routes
router.use(protect);

router.route('/')
    .get(getUserNotifications);

router.route('/:id/read')
    .put(markAsRead);

module.exports = router;
