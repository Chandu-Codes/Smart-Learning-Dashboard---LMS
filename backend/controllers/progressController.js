const Progress = require('../models/Progress');
const Course = require('../models/Course');

// @desc    Get user's progress for a specific course
// @route   GET /api/progress/:courseId
// @access  Private
const getProgress = async (req, res, next) => {
    try {
        let progress = await Progress.findOne({
            user: req.user._id,
            course: req.params.courseId
        }).populate('course', 'title lessons');

        // If no progress exists yet, send a dummy 0% object
        if (!progress) {
            return res.status(200).json({
                user: req.user._id,
                course: req.params.courseId,
                completedLessons: [],
                quizScores: [],
                percentComplete: 0,
                isCertified: false
            });
        }

        res.status(200).json(progress);
    } catch (error) {
        next(error);
    }
};

// @desc    Mark a lesson as completed
// @route   POST /api/progress/:courseId/lesson/:lessonId
// @access  Private
const markLessonComplete = async (req, res, next) => {
    try {
        const { courseId, lessonId } = req.params;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Verify lesson belongs to course
        const validLesson = course.lessons.find(l => l._id.toString() === lessonId);
        if (!validLesson) {
            return res.status(404).json({ message: 'Lesson not found in this course' });
        }

        let progress = await Progress.findOne({ user: req.user._id, course: courseId });

        if (!progress) {
            // First time completing a lesson, create progress record
            progress = await Progress.create({
                user: req.user._id,
                course: courseId,
                completedLessons: [lessonId],
                percentComplete: Math.round((1 / course.lessons.length) * 100),
                history: [{ action: 'Lesson Completed', score: 10 }]
            });
        } else {
            // Add lesson if not already completed
            if (!progress.completedLessons.includes(lessonId)) {
                progress.completedLessons.push(lessonId);
                progress.history.push({ action: 'Lesson Completed', score: 10 });

                // Recalculate percentage
                const totalLessons = course.lessons.length;
                const completedCount = progress.completedLessons.length;
                progress.percentComplete = Math.round((completedCount / totalLessons) * 100);

                // Check for certification threshold (100%)
                if (progress.percentComplete >= 100 && !progress.isCertified) {
                    progress.isCertified = true;
                    progress.certificateDate = new Date();
                }

                await progress.save();
            }
        }

        res.status(200).json(progress);
    } catch (error) {
        next(error);
    }
};

// @desc    Get progress stats for dashboard
// @route   GET /api/progress/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
    try {
        const progressRecords = await Progress.find({ user: req.user._id }).populate('course', 'title thumbnail');

        let totalLessonsCompleted = 0;
        let certificatesEarned = 0;

        progressRecords.forEach(p => {
            totalLessonsCompleted += p.completedLessons.length;
            if (p.isCertified) certificatesEarned++;
        });

        res.status(200).json({
            coursesInProgress: progressRecords.length,
            totalLessonsCompleted,
            certificatesEarned,
            progressList: progressRecords.map(p => ({
                courseId: p.course._id,
                courseTitle: p.course.title,
                thumbnail: p.course.thumbnail,
                percentComplete: p.percentComplete,
                isCertified: p.isCertified
            }))
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get aggregated progress history for line graphs
// @route   GET /api/progress/dashboard/history
// @access  Private
const getProgressHistory = async (req, res, next) => {
    try {
        const progressRecords = await Progress.find({ user: req.user._id });

        // Aggregate history by date (YYYY-MM-DD)
        const dailyScores = {};

        progressRecords.forEach(record => {
            record.history.forEach(item => {
                const dateKey = item.date.toISOString().split('T')[0];
                if (!dailyScores[dateKey]) {
                    dailyScores[dateKey] = 0;
                }
                dailyScores[dateKey] += item.score || 0;
            });
        });

        // Convert to array format for Recharts: [{ date: '2026-03-15', score: 50 }, ...]
        const historyData = Object.keys(dailyScores).map(date => ({
            date,
            score: dailyScores[date]
        })).sort((a, b) => new Date(a.date) - new Date(b.date));

        res.status(200).json(historyData);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProgress,
    markLessonComplete,
    getDashboardStats,
    getProgressHistory
};
