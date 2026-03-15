const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: [true, 'Notification message is required']
    },
    type: {
        type: String,
        enum: ['enrollment', 'review', 'system', 'course_update'],
        default: 'system'
    },
    read: {
        type: Boolean,
        default: false
    },
    link: {
        type: String // Optional link to redirect user when clicked
    }
}, { timestamps: true });

// Prevent old notifications from piling up forever
notificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 }); // Auto-delete after 30 days

module.exports = mongoose.model('Notification', notificationSchema);
