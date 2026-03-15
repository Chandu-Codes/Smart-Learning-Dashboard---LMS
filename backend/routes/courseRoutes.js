const express = require('express');
const {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    enrollCourse,
    getEnrolledCourses,
    getRecommendations,
} = require('../controllers/courseController');

const reviewRouter = require('./reviewRoutes');

const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Re-route into other resource routers
router.use('/:courseId/reviews', reviewRouter);

// Public Routes
router.get('/', getCourses);
router.get('/recommendations', protect, getRecommendations);
router.get('/enrolled', protect, getEnrolledCourses);
router.get('/:id', getCourse);
router.post('/', protect, adminOnly, createCourse);
router.put('/:id', protect, adminOnly, updateCourse);
router.delete('/:id', protect, adminOnly, deleteCourse);
router.post('/:id/enroll', protect, enrollCourse);

module.exports = router;
