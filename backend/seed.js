const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Course = require('./models/Course');
const Progress = require('./models/Progress');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Course.deleteMany({});
        await Progress.deleteMany({});
        console.log('🗑️ Cleared existing data');

        // Create admin user
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@smartlearn.com',
            password: 'admin123',
            role: 'admin',
        });
        console.log('👤 Admin created: admin@smartlearn.com / admin123');

        // Create student user
        const student = await User.create({
            name: 'Student User',
            email: 'student@smartlearn.com',
            password: 'student123',
            role: 'student',
        });
        console.log('👤 Student created: student@smartlearn.com / student123');

        // Create sample courses
        const courses = await Course.insertMany([
            {
                title: 'Complete React Masterclass 2026',
                description: 'Master React from scratch — hooks, context, Redux, testing, and building real-world projects. Learn modern patterns and best practices used by top companies.',
                instructor: 'Admin User',
                category: 'Web Development',
                level: 'Intermediate',
                price: 0,
                targetRoles: ['Frontend Developer', 'Full-Stack Developer'],
                thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'Introduction to React', duration: '15 min', order: 1 },
                    { title: 'JSX & Components', duration: '22 min', order: 2 },
                    { title: 'State & Props', duration: '28 min', order: 3 },
                    { title: 'Hooks Deep Dive', duration: '35 min', order: 4 },
                    { title: 'Context API', duration: '20 min', order: 5 },
                    { title: 'React Router', duration: '25 min', order: 6 },
                ],
            },
            {
                title: 'Node.js & Express Backend Development',
                description: 'Build robust RESTful APIs with Node.js and Express. Learn authentication, database integration, error handling, and deployment best practices.',
                instructor: 'Admin User',
                category: 'Web Development',
                level: 'Beginner',
                price: 0,
                targetRoles: ['Backend Developer', 'Full-Stack Developer'],
                thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'Node.js Fundamentals', duration: '20 min', order: 1 },
                    { title: 'Express Setup & Routing', duration: '25 min', order: 2 },
                    { title: 'MongoDB & Mongoose', duration: '30 min', order: 3 },
                    { title: 'Authentication with JWT', duration: '35 min', order: 4 },
                    { title: 'Error Handling', duration: '18 min', order: 5 },
                ],
            },
            {
                title: 'Python for Data Science',
                description: 'Learn Python programming for data analysis, visualization, and machine learning. Covers NumPy, Pandas, Matplotlib, and scikit-learn with hands-on projects.',
                instructor: 'Admin User',
                category: 'Data Science',
                level: 'Beginner',
                price: 0,
                targetRoles: ['Data Scientist'],
                thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'Python Basics', duration: '30 min', order: 1 },
                    { title: 'NumPy Arrays', duration: '25 min', order: 2 },
                    { title: 'Pandas DataFrames', duration: '35 min', order: 3 },
                    { title: 'Data Visualization', duration: '28 min', order: 4 },
                ],
            },
            {
                title: 'Flutter Mobile App Development',
                description: 'Build beautiful, native mobile apps for iOS and Android from a single codebase. Master Dart, widgets, state management, and app deployment.',
                instructor: 'Admin User',
                category: 'Mobile Development',
                level: 'Intermediate',
                price: 0,
                targetRoles: ['Mobile Developer'],
                thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'Dart Programming', duration: '25 min', order: 1 },
                    { title: 'Flutter Widgets', duration: '30 min', order: 2 },
                    { title: 'State Management', duration: '35 min', order: 3 },
                    { title: 'Navigation & Routing', duration: '20 min', order: 4 },
                    { title: 'Building a Real App', duration: '45 min', order: 5 },
                ],
            },
            {
                title: 'Machine Learning Fundamentals',
                description: 'Understand the core concepts of machine learning — supervised, unsupervised learning, neural networks, and building your first ML models.',
                instructor: 'Admin User',
                category: 'Machine Learning',
                level: 'Advanced',
                price: 0,
                targetRoles: ['Data Scientist', 'Machine Learning Engineer'],
                thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'What is Machine Learning?', duration: '15 min', order: 1 },
                    { title: 'Linear Regression', duration: '30 min', order: 2 },
                    { title: 'Classification', duration: '35 min', order: 3 },
                    { title: 'Neural Networks', duration: '40 min', order: 4 },
                ],
            },
            {
                title: 'UI/UX Design with Figma',
                description: 'Learn user interface and user experience design from scratch. Create stunning prototypes and design systems using Figma with real-world projects.',
                instructor: 'Admin User',
                category: 'Design',
                level: 'Beginner',
                price: 0,
                targetRoles: ['UI/UX Designer', 'Frontend Developer'],
                thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
                createdBy: admin._id,
                lessons: [
                    { title: 'Design Principles', duration: '20 min', order: 1 },
                    { title: 'Figma Basics', duration: '25 min', order: 2 },
                    { title: 'Components & Variants', duration: '30 min', order: 3 },
                    { title: 'Prototyping', duration: '25 min', order: 4 },
                ],
            },
        ]);

        console.log(`📚 Created ${courses.length} sample courses`);

        // Enroll student in first 2 courses
        student.enrolledCourses = [courses[0]._id, courses[1]._id];
        await student.save();

        courses[0].enrolledStudents = 1;
        courses[1].enrolledStudents = 1;
        await courses[0].save();
        await courses[1].save();

        console.log('📝 Enrolled student in 2 courses');

        // Create mock progress history for line graphs
        const today = new Date();
        const d1 = new Date(today); d1.setDate(d1.getDate() - 3);
        const d2 = new Date(today); d2.setDate(d2.getDate() - 2);
        const d3 = new Date(today); d3.setDate(d3.getDate() - 1);

        await Progress.create({
            user: student._id,
            course: courses[0]._id,
            completedLessons: [courses[0].lessons[0]._id, courses[0].lessons[1]._id],
            percentComplete: 33,
            history: [
                { date: d1, action: 'Lesson Completed', score: 10 },
                { date: d2, action: 'Lesson Completed', score: 10 },
                { date: d3, action: 'Score Bonus', score: 25 },
                { date: today, action: 'Lesson Completed', score: 10 }
            ]
        });

        console.log('📈 Generated mock progress history');

        console.log('\n🎉 Seed completed successfully!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Admin:   admin@smartlearn.com / admin123');
        console.log('Student: student@smartlearn.com / student123');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
};

seedData();
