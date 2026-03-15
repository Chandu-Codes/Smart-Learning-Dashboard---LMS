import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        instructor: user?.name || '',
        category: 'Web Development',
        level: 'Beginner',
        price: 0,
        thumbnail: '',
    });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const { data } = await api.get('/courses');
            setCourses(data);
        } catch (err) {
            console.error('Failed to fetch courses');
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage({ text: '', type: '' });
        try {
            await api.post('/courses', {
                ...formData,
                price: Number(formData.price),
            });
            setMessage({ text: '✅ Course created successfully!', type: 'success' });
            setFormData({
                title: '',
                description: '',
                instructor: user?.name || '',
                category: 'Web Development',
                level: 'Beginner',
                price: 0,
                thumbnail: '',
            });
            fetchCourses();
        } catch (err) {
            setMessage({ text: err.response?.data?.message || 'Failed to create course', type: 'error' });
        }
        setSubmitting(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this course?')) return;
        try {
            await api.delete(`/courses/${id}`);
            setCourses(courses.filter((c) => c._id !== id));
        } catch (err) {
            alert('Failed to delete course');
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Admin Dashboard 🛠️</h1>
                <p>Manage your courses and content</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <h3>{courses.length}</h3>
                    <p>Total Courses</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <h3>{courses.reduce((sum, c) => sum + (c.enrolledStudents || 0), 0)}</h3>
                    <p>Total Enrollments</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">⭐</div>
                    <h3>{user?.role}</h3>
                    <p>Your Role</p>
                </div>
            </div>

            {/* Create Course Form */}
            <div className="admin-form">
                <h2>➕ Create New Course</h2>

                {message.text && (
                    <div className={message.type === 'success' ? 'form-success' : 'form-error'}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Course Title</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. React Masterclass"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Instructor Name</label>
                            <input
                                type="text"
                                name="instructor"
                                placeholder="Your name"
                                value={formData.instructor}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="What will students learn?"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            required
                            style={{
                                width: '100%',
                                padding: '14px 18px',
                                background: 'rgba(255, 255, 255, 0.04)',
                                border: '1px solid var(--border-glass)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-family)',
                                fontSize: '0.95rem',
                                resize: 'vertical',
                            }}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select name="category" value={formData.category} onChange={handleChange} className="filter-select" style={{ width: '100%', borderRadius: 'var(--radius-md)' }}>
                                <option value="Web Development">Web Development</option>
                                <option value="Mobile Development">Mobile Development</option>
                                <option value="Data Science">Data Science</option>
                                <option value="Machine Learning">Machine Learning</option>
                                <option value="DevOps">DevOps</option>
                                <option value="Design">Design</option>
                                <option value="Business">Business</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Level</label>
                            <select name="level" value={formData.level} onChange={handleChange} className="filter-select" style={{ width: '100%', borderRadius: 'var(--radius-md)' }}>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Price ($)</label>
                            <input
                                type="number"
                                name="price"
                                placeholder="0 for free"
                                value={formData.price}
                                onChange={handleChange}
                                min={0}
                            />
                        </div>
                        <div className="form-group">
                            <label>Thumbnail URL</label>
                            <input
                                type="text"
                                name="thumbnail"
                                placeholder="https://..."
                                value={formData.thumbnail}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                        {submitting ? 'Creating...' : 'Create Course'}
                    </button>
                </form>
            </div>

            {/* Courses List */}
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '20px' }}>Your Courses</h2>
            {loading ? (
                <div className="loading"><div className="spinner"></div></div>
            ) : courses.length > 0 ? (
                <div className="admin-courses-list">
                    {courses.map((course) => (
                        <div key={course._id} className="admin-course-item">
                            <div className="admin-course-info">
                                <h4>{course.title}</h4>
                                <p>{course.category} · {course.level} · {course.enrolledStudents} students · {course.price === 0 ? 'Free' : `$${course.price}`}</p>
                            </div>
                            <div className="admin-course-actions">
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(course._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h3>No courses yet</h3>
                    <p>Create your first course above!</p>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
