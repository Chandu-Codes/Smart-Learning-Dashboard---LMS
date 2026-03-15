const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    completedLessons: [{
        type: mongoose.Schema.Types.ObjectId
        // Refers to the lesson _ids within the Course model
    }],
    quizScores: [{
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Quiz'
        },
        scorePercentage: Number,
        passed: Boolean
    }],
    percentComplete: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    isCertified: {
        type: Boolean,
        default: false
    },
    certificateDate: {
        type: Date
    },
    history: [{
        date: {
            type: Date,
            default: Date.now
        },
        action: String,
        score: Number
    }]
}, {
    timestamps: true
});

// Compound index to ensure 1 progress record per user per course
progressSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
