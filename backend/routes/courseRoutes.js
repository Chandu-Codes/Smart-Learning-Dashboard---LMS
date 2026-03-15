const express = require('express');
const router = express.Router();
const {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    enrollCourse,
    getEnrolledCourses,
} = require('../controllers/courseController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getCourses);
router.get('/enrolled', protect, getEnrolledCourses);
router.get('/:id', getCourse);
router.post('/', protect, adminOnly, createCourse);
router.put('/:id', protect, adminOnly, updateCourse);
router.delete('/:id', protect, adminOnly, deleteCourse);
router.post('/:id/enroll', protect, enrollCourse);

module.exports = router;
