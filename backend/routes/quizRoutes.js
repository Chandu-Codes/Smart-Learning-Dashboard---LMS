const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
    createQuiz,
    getQuizzesForCourse,
    getQuizById,
    submitQuiz,
    deleteQuiz
} = require('../controllers/quizController');

// Public/Student routes (but must be logged in)
router.route('/course/:courseId').get(protect, getQuizzesForCourse);
router.route('/:id').get(protect, getQuizById);
router.route('/:id/submit').post(protect, submitQuiz);

// Admin-only routes
router.route('/').post(protect, adminOnly, createQuiz);
router.route('/:id').delete(protect, adminOnly, deleteQuiz);

module.exports = router;
