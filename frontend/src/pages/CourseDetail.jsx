import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const CourseDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [enrolled, setEnrolled] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const { data } = await api.get(`/courses/${id}`);
                setCourse(data);

                if (user) {
                    try {
                        const enrolledRes = await api.get('/courses/enrolled');
                        const isEnrolled = enrolledRes.data.some(c => c._id === id);
                        setEnrolled(isEnrolled);
                    } catch (e) { }
                }
            } catch (err) {
                console.error('Failed to fetch course');
            }
            setLoading(false);
        };
        fetchCourse();
    }, [id, user]);

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setEnrolling(true);
        try {
            await api.post(`/courses/${id}/enroll`);
            setEnrolled(true);
            setMessage('🎉 Successfully enrolled!');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to enroll');
        }
        setEnrolling(false);
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    if (!course) {
        return (
            <div className="page-container">
                <div className="empty-state">
                    <h3>Course not found</h3>
                    <p>This course may have been removed.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="course-detail">
            <div className="course-detail-header">
                <img
                    className="course-detail-image"
                    src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                    alt={course.title}
                />
                <h1>{course.title}</h1>
                <div className="course-detail-meta">
                    <span>👤 {course.instructor}</span>
                    <span>📂 {course.category}</span>
                    <span>📊 {course.level}</span>
                    <span>📚 {course.lessons?.length || 0} lessons</span>
                    <span>👥 {course.enrolledStudents} students</span>
                    <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                        {course.price === 0 ? 'Free' : `$${course.price}`}
                    </span>
                </div>
                <p className="course-detail-description">{course.description}</p>

                {message && <div className="form-success">{message}</div>}

                {!enrolled ? (
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={handleEnroll}
                        disabled={enrolling}
                    >
                        {enrolling ? 'Enrolling...' : 'Enroll Now — Free'}
                    </button>
                ) : (
                    <div className="btn btn-secondary btn-lg" style={{ cursor: 'default' }}>
                        ✅ Already Enrolled
                    </div>
                )}
            </div>

            {course.lessons && course.lessons.length > 0 && (
                <div className="lessons-list">
                    <h2>Course Content</h2>
                    {course.lessons.map((lesson, idx) => (
                        <div key={idx} className="lesson-item">
                            <div className="lesson-number">{idx + 1}</div>
                            <div className="lesson-info">
                                <h4>{lesson.title}</h4>
                                <p>{lesson.duration || 'Duration TBD'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CourseDetail;
