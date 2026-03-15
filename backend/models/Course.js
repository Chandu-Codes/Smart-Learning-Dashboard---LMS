const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    videoUrl: {
        type: String,
        default: '',
    },
    duration: {
        type: String,
        default: '0 min',
    },
    order: {
        type: Number,
        default: 0,
    },
});

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a course title'],
        trim: true,
        maxlength: 200,
    },
    description: {
        type: String,
        required: [true, 'Please provide a course description'],
        maxlength: 2000,
    },
    instructor: {
        type: String,
        required: [true, 'Please provide an instructor name'],
    },
    thumbnail: {
        type: String,
        default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    },
    category: {
        type: String,
        required: true,
        enum: ['Web Development', 'Mobile Development', 'Data Science', 'Machine Learning', 'DevOps', 'Design', 'Business', 'Other'],
    },
    level: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner',
    },
    targetRoles: [{
        type: String,
    }],

    numReviews: {
        type: Number,
        default: 0
    },
    price: {
        type: Number,
        default: 0,
    },
    lessons: [lessonSchema],
    enrolledStudents: {
        type: Number,
        default: 0,
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    totalRatings: {
        type: Number,
        default: 0,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
}, {
    timestamps: true,
});

courseSchema.index({ title: 'text', description: 'text' });
courseSchema.index({ category: 1 });

module.exports = mongoose.model('Course', courseSchema);
