const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Notification = require('../models/Notification');

// @desc    Get user notifications
// @route   GET /api/notifications
// @access  Private
exports.getUserNotifications = asyncHandler(async (req, res, next) => {
    const notifications = await Notification.find({ user: req.user.id })
        .sort('-createdAt')
        .limit(20);

    const unreadCount = await Notification.countDocuments({ user: req.user.id, read: false });

    res.status(200).json({
        success: true,
        unreadCount,
        data: notifications
    });
});

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
exports.markAsRead = asyncHandler(async (req, res, next) => {
    let notification = await Notification.findById(req.params.id);

    if (!notification) {
        return next(new ErrorResponse(`Notification not found with id of ${req.params.id}`, 404));
    }

    // Make sure user owns notification
    if (notification.user.toString() !== req.user.id) {
        return next(new ErrorResponse('Not authorized to access this notification', 401));
    }

    notification = await Notification.findByIdAndUpdate(
        req.params.id,
        { read: true },
        { new: true, runValidators: true }
    );

    res.status(200).json({
        success: true,
        data: notification
    });
});

// Utility function to be used internally by other controllers
exports.createNotification = async (userId, message, type = 'system', link = '') => {
    try {
        await Notification.create({
            user: userId,
            message,
            type,
            link
        });
    } catch (err) {
        console.error('Failed to create notification', err);
    }
};
