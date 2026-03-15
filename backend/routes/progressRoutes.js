const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    getProgress,
    markLessonComplete,
    getDashboardStats,
    getProgressHistory
} = require('../controllers/progressController');

router.route('/dashboard/stats').get(protect, getDashboardStats);
router.route('/dashboard/history').get(protect, getProgressHistory);
router.route('/:courseId').get(protect, getProgress);
router.route('/:courseId/lesson/:lessonId').post(protect, markLessonComplete);

module.exports = router;
