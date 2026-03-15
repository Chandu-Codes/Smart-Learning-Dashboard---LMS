const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: [true, 'Please add the question text']
    },
    options: [{
        type: String,
        required: true
    }],
    correctAnswerIndex: {
        type: Number,
        required: true,
        min: 0
    },
    points: {
        type: Number,
        default: 10
    }
});

const quizSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    lesson: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course.lessons' // Optional: link quiz to specific lesson
    },
    title: {
        type: String,
        required: [true, 'Please add a quiz title'],
        trim: true
    },
    description: {
        type: String
    },
    questions: [questionSchema],
    passingScore: {
        type: Number, // Percentage 0-100
        default: 70
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Quiz', quizSchema);
