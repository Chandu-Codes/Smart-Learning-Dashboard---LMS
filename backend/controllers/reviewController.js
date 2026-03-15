const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Review = require('../models/Review');
const Course = require('../models/Course');

// @desc    Get reviews for a course
// @route   GET /api/courses/:courseId/reviews
// @access  Public
exports.getReviews = asyncHandler(async (req, res, next) => {
    const reviews = await Review.find({ course: req.params.courseId })
        .populate({
            path: 'user',
            select: 'name'
        })
        .sort('-createdAt');

    res.status(200).json({
        success: true,
        count: reviews.length,
        data: reviews
    });
});

// @desc    Add review
// @route   POST /api/courses/:courseId/reviews
// @access  Private
exports.addReview = asyncHandler(async (req, res, next) => {
    req.body.course = req.params.courseId;
    req.body.user = req.user.id;

    const course = await Course.findById(req.params.courseId);

    if (!course) {
        return next(
            new ErrorResponse(`No course found with the id of ${req.params.courseId}`, 404)
        );
    }

    // Check if user already submitted a review
    const existingReview = await Review.findOne({
        course: req.params.courseId,
        user: req.user.id
    });

    if (existingReview) {
        return next(new ErrorResponse('You have already reviewed this course', 400));
    }

    const review = await Review.create(req.body);

    // Populate user name before returning
    await review.populate('user', 'name');

    // Trigger Notification
    const { createNotification } = require('./notificationController');
    await createNotification(
        req.user.id,
        `Thank you for reviewing ${course.title}! Your feedback helps others learn.`,
        'review',
        `/courses/${course._id}`
    );

    res.status(201).json({
        success: true,
        data: review
    });
});
