import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';

const Home = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await api.get('/courses');
                setCourses(data.slice(0, 6));
            } catch (err) {
                console.log('No courses yet');
            }
        };
        fetchCourses();
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span>🚀 Platform Launch 2026</span>
                    </div>
                    <h1 className="hero-title">
                        Learn Without <br />
                        <span className="gradient-text">Boundaries</span>
                    </h1>
                    <p className="hero-subtitle">
                        Master new skills with world-class courses, interactive quizzes, and personalized learning paths. Your journey to expertise starts here.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/register" className="btn btn-primary btn-lg">Start Learning Free</Link>
                        <Link to="/courses" className="btn btn-secondary btn-lg">Browse Courses</Link>
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <h3>500+</h3>
                            <p>Active Courses</p>
                        </div>
                        <div className="hero-stat">
                            <h3>50K+</h3>
                            <p>Students Enrolled</p>
                        </div>
                        <div className="hero-stat">
                            <h3>95%</h3>
                            <p>Satisfaction Rate</p>
                        </div>
                        <div className="hero-stat">
                            <h3>200+</h3>
                            <p>Expert Instructors</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section">
                <div className="section-header">
                    <h2 className="section-title">Why Choose SmartLearn?</h2>
                    <p className="section-subtitle">
                        Everything you need to accelerate your learning journey
                    </p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>Personalized Learning</h3>
                        <p>AI-powered recommendations tailored to your goals, pace, and learning style for maximum efficiency.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎬</div>
                        <h3>HD Video Content</h3>
                        <p>Crystal-clear video lessons from industry experts, with downloadable resources and subtitles.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🧠</div>
                        <h3>Interactive Quizzes</h3>
                        <p>Test your knowledge with engaging quizzes and get instant feedback to reinforce your learning.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Progress Tracking</h3>
                        <p>Visual dashboards to monitor your progress, streaks, and achievements across all courses.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🏆</div>
                        <h3>Certificates</h3>
                        <p>Earn verified certificates upon completion to showcase your skills to employers.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">💬</div>
                        <h3>Community Support</h3>
                        <p>Join a thriving community of learners. Get help, share insights, and grow together.</p>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            {courses.length > 0 && (
                <section className="section">
                    <div className="section-header">
                        <h2 className="section-title">Featured Courses</h2>
                        <p className="section-subtitle">Start with our most popular courses</p>
                    </div>
                    <div className="courses-grid">
                        {courses.map((course) => (
                            <CourseCard key={course._id} course={course} />
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '48px' }}>
                        <Link to="/courses" className="btn btn-secondary btn-lg">
                            View All Courses →
                        </Link>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="section" style={{ textAlign: 'center' }}>
                <h2 className="section-title">Ready to Transform Your Career?</h2>
                <p className="section-subtitle" style={{ marginBottom: '36px' }}>
                    Join thousands of learners already building their future with SmartLearn
                </p>
                <Link to="/register" className="btn btn-primary btn-lg">
                    Get Started — It's Free
                </Link>
            </section>

            <Footer />
        </>
    );
};

export default Home;
