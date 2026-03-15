const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all courses
// @route   GET /api/courses
const getCourses = async (req, res) => {
    try {
        const { category, level, search } = req.query;
        let query = {};

        if (category) query.category = category;
        if (level) query.level = level;
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        const courses = await Course.find(query).sort({ createdAt: -1 });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single course
// @route   GET /api/courses/:id
const getCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create course (Admin only)
// @route   POST /api/courses
const createCourse = async (req, res) => {
    try {
        const course = await Course.create({
            ...req.body,
            createdBy: req.user._id,
        });
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update course (Admin only)
// @route   PUT /api/courses/:id
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete course (Admin only)
// @route   DELETE /api/courses/:id
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Enroll in a course
// @route   POST /api/courses/:id/enroll
const enrollCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const user = await User.findById(req.user._id);
        if (user.enrolledCourses.includes(req.params.id)) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        user.enrolledCourses.push(req.params.id);
        await user.save();

        course.enrolledStudents += 1;
        await course.save();

        res.json({ message: 'Enrolled successfully', course });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get enrolled courses for current user
// @route   GET /api/courses/enrolled
const getEnrolledCourses = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('enrolledCourses');
        res.json(user.enrolledCourses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get recommended courses based on user's learning role
// @route   GET /api/courses/recommendations
const getRecommendations = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user.learningRole) {
            return res.json([]);
        }

        const recommendedCourses = await Course.find({
            targetRoles: user.learningRole,
            _id: { $nin: user.enrolledCourses }
        }).sort({ rating: -1 }).limit(6);

        res.json(recommendedCourses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    enrollCourse,
    getEnrolledCourses,
    getRecommendations,
};
