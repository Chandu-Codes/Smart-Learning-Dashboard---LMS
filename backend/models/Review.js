const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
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
    rating: {
        type: Number,
        required: [true, 'Please add a rating between 1 and 5'],
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: [true, 'Please add a review comment'],
        trim: true,
        maxlength: 500
    }
}, { timestamps: true });

// Prevent user from submitting more than one review per course
reviewSchema.index({ course: 1, user: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.getAverageRating = async function (courseId) {
    const obj = await this.aggregate([
        {
            $match: { course: courseId }
        },
        {
            $group: {
                _id: '$course',
                averageRating: { $avg: '$rating' },
                numOfReviews: { $sum: 1 }
            }
        }
    ]);

    try {
        await this.model('Course').findByIdAndUpdate(courseId, {
            rating: obj[0]?.averageRating || 0,
            numReviews: obj[0]?.numOfReviews || 0
        });
    } catch (err) {
        console.error(err);
    }
};

// Call getAverageRating after saving review
reviewSchema.post('save', function () {
    this.constructor.getAverageRating(this.course);
});

// Call getAverageRating before removing review
reviewSchema.pre('remove', function (next) {
    this.constructor.getAverageRating(this.course);
    next();
});

module.exports = mongoose.model('Review', reviewSchema);
