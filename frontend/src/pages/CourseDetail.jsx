import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { reviews as reviewApi } from '../services/api';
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

    // Reviews State
    const [courseReviews, setCourseReviews] = useState([]);
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewComment, setReviewComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);
    const [reviewMessage, setReviewMessage] = useState('');

    useEffect(() => {
        const fetchCourseAndReviews = async () => {
            try {
                const { data: courseData } = await api.get(`/courses/${id}`);
                setCourse(courseData);

                // Fetch reviews
                try {
                    const { data: revData } = await reviewApi.getCourseReviews(id);
                    setCourseReviews(revData.data || []);
                } catch (e) {
                    console.error('Failed to load reviews');
                }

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
        fetchCourseAndReviews();
    }, [id, user]);

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        const isEnrolled = course.students?.includes(user._id);
        if (isEnrolled) {
            navigate(`/courses/${id}/learn`);
            return;
        }

        try {
            setEnrolling(true);
            await api.post(`/courses/${id}/enroll`);
            setCourse({
                ...course,
                students: [...(course.students || []), user._id]
            });
            navigate(`/courses/${id}/learn`);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to enroll in course');
        } finally {
            setEnrolling(false);
        }
    };

    const submitReview = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            setSubmittingReview(true);
            setReviewMessage('');
            const { data } = await reviewApi.addReview(id, { rating: reviewRating, comment: reviewComment });

            // Add new review to list
            setCourseReviews([data.data, ...courseReviews]);
            setReviewComment('');
            setReviewRating(5);
            setReviewMessage('Review submitted successfully!');

            // Update local course rating estimate visually
            setCourse(prev => ({
                ...prev,
                rating: prev.numReviews === 0
                    ? reviewRating
                    : ((prev.rating * prev.numReviews) + reviewRating) / (prev.numReviews + 1),
                numReviews: prev.numReviews + 1
            }));

            setTimeout(() => setReviewMessage(''), 3000);
        } catch (err) {
            setReviewMessage(err.response?.data?.error || 'Failed to submit review');
        } finally {
            setSubmittingReview(false);
        }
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
                    <span style={{ color: 'var(--warning)', fontWeight: 700 }}>
                        ⭐ {course.rating ? course.rating.toFixed(1) : 'New'} ({course.numReviews || 0})
                    </span>
                    <span style={{ color: 'var(--success)', fontWeight: 700, marginLeft: '8px' }}>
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
                        style={{ marginTop: '16px' }}
                    >
                        {enrolling ? 'Enrolling...' : 'Enroll Now — Free'}
                    </button>
                ) : (
                    <button
                        className="btn btn-secondary btn-lg"
                        onClick={() => navigate(`/courses/${id}/learn`)}
                        style={{ marginTop: '16px' }}
                    >
                        ▶️ Continue Learning
                    </button>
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

            {/* Reviews Section */}
            <div className="lessons-list" style={{ marginTop: '32px' }}>
                <h2>Reviews & Ratings</h2>

                {/* Review Form (Only for enrolled users or authenticated users, currently any user can try) */}
                {user && enrolled && (
                    <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-glass)', marginBottom: '32px' }}>
                        <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.2rem' }}>Leave a Review</h3>
                        <form onSubmit={submitReview}>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Rating</label>
                                <select
                                    value={reviewRating}
                                    onChange={(e) => setReviewRating(Number(e.target.value))}
                                    style={{ width: '100%', padding: '12px', background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', marginBottom: '16px' }}
                                >
                                    <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
                                    <option value="4">⭐⭐⭐⭐ - Very Good</option>
                                    <option value="3">⭐⭐⭐ - Good</option>
                                    <option value="2">⭐⭐ - Fair</option>
                                    <option value="1">⭐ - Poor</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Comment</label>
                                <textarea
                                    value={reviewComment}
                                    onChange={(e) => setReviewComment(e.target.value)}
                                    placeholder="What did you think of this course?"
                                    required
                                    style={{ width: '100%', padding: '12px', background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', minHeight: '100px', marginBottom: '16px', resize: 'vertical' }}
                                ></textarea>
                            </div>
                            {reviewMessage && (
                                <div style={{
                                    padding: '12px',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: '16px',
                                    background: reviewMessage.includes('Failed') || reviewMessage.includes('already') ? 'rgba(255, 99, 132, 0.1)' : 'rgba(46, 213, 115, 0.1)',
                                    color: reviewMessage.includes('Failed') || reviewMessage.includes('already') ? 'var(--danger)' : 'var(--success)',
                                    border: `1px solid ${reviewMessage.includes('Failed') || reviewMessage.includes('already') ? 'var(--danger)' : 'var(--success)'}`
                                }}>
                                    {reviewMessage}
                                </div>
                            )}
                            <button type="submit" className="btn btn-primary" disabled={submittingReview}>
                                {submittingReview ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Reviews List */}
                <div className="reviews-list">
                    {courseReviews.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to review this course!</p>
                    ) : (
                        courseReviews.map(review => (
                            <div key={review._id} style={{
                                padding: '20px',
                                borderBottom: '1px solid var(--border-glass)',
                                marginBottom: '16px'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>{review.user?.name || 'Anonymous User'}</strong>
                                    <span style={{ color: 'var(--warning)' }}>{'⭐'.repeat(review.rating)}</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{review.comment}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
