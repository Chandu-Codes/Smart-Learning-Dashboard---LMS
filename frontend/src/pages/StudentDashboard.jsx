import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import CourseCard from '../components/CourseCard';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEnrolled = async () => {
            try {
                const { data } = await api.get('/courses/enrolled');
                setEnrolledCourses(data);
            } catch (err) {
                console.error('Failed to fetch enrolled courses');
            }
            setLoading(false);
        };
        fetchEnrolled();
    }, []);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome back, {user?.name} 👋</h1>
                <p>Here's your learning overview</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <h3>{enrolledCourses.length}</h3>
                    <p>Enrolled Courses</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🔥</div>
                    <h3>7</h3>
                    <p>Day Streak</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">⏱️</div>
                    <h3>24h</h3>
                    <p>Time Learned</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🏆</div>
                    <h3>0</h3>
                    <p>Certificates</p>
                </div>
            </div>

            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>My Courses</h2>
                <Link to="/courses" className="btn btn-secondary btn-sm">Browse More</Link>
            </div>

            {loading ? (
                <div className="loading"><div className="spinner"></div></div>
            ) : enrolledCourses.length > 0 ? (
                <div className="courses-grid">
                    {enrolledCourses.map((course) => (
                        <CourseCard key={course._id} course={course} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h3>No courses yet</h3>
                    <p>Start exploring and enroll in your first course!</p>
                    <Link to="/courses" className="btn btn-primary" style={{ marginTop: '16px' }}>
                        Explore Courses
                    </Link>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
