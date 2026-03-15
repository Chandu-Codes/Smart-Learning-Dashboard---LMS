const Quiz = require('../models/Quiz');
const Course = require('../models/Course');
const Progress = require('../models/Progress');

// @desc    Create a quiz (Admin/Instructor)
// @route   POST /api/quizzes
// @access  Private/Admin
const createQuiz = async (req, res, next) => {
    try {
        const { courseId, lessonId, title, description, questions, passingScore } = req.body;

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const quiz = await Quiz.create({
            course: courseId,
            lesson: lessonId, // Optional
            title,
            description,
            questions,
            passingScore
        });

        res.status(201).json(quiz);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all quizzes for a course
// @route   GET /api/quizzes/course/:courseId
// @access  Private
const getQuizzesForCourse = async (req, res, next) => {
    try {
        const quizzes = await Quiz.find({ course: req.params.courseId });
        // Strip correct answers if user is a student
        if (req.user.role === 'student') {
            const sanitizedQuizzes = quizzes.map(quiz => {
                const q = quiz.toObject();
                q.questions.forEach(question => delete question.correctAnswerIndex);
                return q;
            });
            return res.status(200).json(sanitizedQuizzes);
        }

        res.status(200).json(quizzes);
    } catch (error) {
        next(error);
    }
};

// @desc    Get a single quiz by ID
// @route   GET /api/quizzes/:id
// @access  Private
const getQuizById = async (req, res, next) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        if (req.user.role === 'student') {
            const q = quiz.toObject();
            q.questions.forEach(question => delete question.correctAnswerIndex);
            return res.status(200).json(q);
        }

        res.status(200).json(quiz);
    } catch (error) {
        next(error);
    }
};

// @desc    Submit quiz answers and calculate score
// @route   POST /api/quizzes/:id/submit
// @access  Private
const submitQuiz = async (req, res, next) => {
    try {
        const { answers } = req.body; // Array of selected option indices corresponding to questions
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        let correctCount = 0;
        let totalPoints = 0;
        let earnedPoints = 0;

        quiz.questions.forEach((question, index) => {
            totalPoints += question.points || 10;
            if (answers[index] === question.correctAnswerIndex) {
                correctCount++;
                earnedPoints += question.points || 10;
            }
        });

        const scorePercentage = Math.round((earnedPoints / totalPoints) * 100);
        const passed = scorePercentage >= quiz.passingScore;

        // Save score to progress
        let progress = await Progress.findOne({ user: req.user._id, course: quiz.course });
        if (progress) {
            // Check if already took this quiz
            const existingScoreIndex = progress.quizScores.findIndex(q => q.quiz.toString() === quiz._id.toString());
            if (existingScoreIndex > -1) {
                // Only update if new score is higher
                if (scorePercentage > progress.quizScores[existingScoreIndex].scorePercentage) {
                    progress.quizScores[existingScoreIndex].scorePercentage = scorePercentage;
                    progress.quizScores[existingScoreIndex].passed = passed;
                }
            } else {
                progress.quizScores.push({ quiz: quiz._id, scorePercentage, passed });
            }
            await progress.save();
        }

        res.status(200).json({
            score: scorePercentage,
            correctCount,
            totalQuestions: quiz.questions.length,
            passed,
            earnedPoints,
            totalPoints
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a quiz
// @route   DELETE /api/quizzes/:id
// @access  Private/Admin
const deleteQuiz = async (req, res, next) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        await quiz.deleteOne();
        res.status(200).json({ message: 'Quiz removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createQuiz,
    getQuizzesForCourse,
    getQuizById,
    submitQuiz,
    deleteQuiz
};
