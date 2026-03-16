import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { progress, courses, auth } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Trophy, Clock, BookOpen, Award, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ROLES = [
    'Frontend Developer',
    'Backend Developer',
    'Full-Stack Developer',
    'Mobile Developer',
    'Data Scientist',
    'UI/UX Designer',
];

const ROADMAP_DATA = {
    'Frontend Developer': [
        { id: 'fe1', title: 'HTML & CSS Basics', topics: ['Semantics', 'Layouts', 'Flexbox', 'Grid'] },
        { id: 'fe2', title: 'Modern CSS', topics: ['Animations', 'Sass', 'Tailwind', 'Responsive Design'] },
        { id: 'fe3', title: 'JS Fundamentals', topics: ['DOM', 'ES6+', 'Async/Await', 'APIs'] },
        { id: 'fe4', title: 'React Essentials', topics: ['Components', 'Hooks', 'Routing', 'Context'] },
        { id: 'fe5', title: 'Advanced React', topics: ['Redux', 'Performance', 'Next.js'] },
        { id: 'fe6', title: 'Frontend Capstone', topics: ['Portfolio', 'Testing', 'Deployment'] }
    ],
    'Backend Developer': [
        { id: 'be1', title: 'Internet Basics', topics: ['HTTP/HTTPS', 'DNS', 'Browsers'] },
        { id: 'be2', title: 'Node.js & Express', topics: ['Modules', 'Middleware', 'REST APIs'] },
        { id: 'be3', title: 'Database Foundation', topics: ['MongoDB', 'Schema Design', 'Aggregation'] },
        { id: 'be4', title: 'Auth & Security', topics: ['JWT', 'Hashing', 'Sanitization'] },
        { id: 'be5', title: 'Cloud & DevOps', topics: ['Docker', 'AWS/Heroku', 'CI/CD'] }
    ],
    'Full-Stack Developer': [
        { id: 'fs1', title: 'Frontend Basics', topics: ['HTML', 'CSS', 'JS Essentials'] },
        { id: 'fs2', title: 'React Mastery', topics: ['Single Page Apps', 'Hooks'] },
        { id: 'fs3', title: 'Server-side Logic', topics: ['Node', 'Express', 'API Integration'] },
        { id: 'fs4', title: 'Full-stack App', topics: ['MERN Stack', 'Database Integration'] },
        { id: 'fs5', title: 'Deployment', topics: ['Production Ready', 'Scale'] }
    ],
    'Mobile Developer': [
        { id: 'mb1', title: 'Mobile UI/UX', topics: ['Navigation', 'Gestures', 'Adaptive Design'] },
        { id: 'mb2', title: 'React Native', topics: ['Components', 'Styling', 'API Calls'] },
        { id: 'mb3', title: 'Native Modules', topics: ['Camera', 'Push Notifications', 'Storage'] },
        { id: 'mb4', title: 'Release Management', topics: ['App Store', 'Play Store'] }
    ],
    'Data Scientist': [
        { id: 'ds1', title: 'Python Basics', topics: ['Data Types', 'Pandas', 'NumPy'] },
        { id: 'ds2', title: 'Data Analysis', topics: ['Visualization', 'Exploration', 'Cleaning'] },
        { id: 'ds3', title: 'Machine Learning', topics: ['Scikit-learn', 'Regression', 'Classification'] },
        { id: 'ds4', title: 'Neural Networks', topics: ['Deep Learning', 'PyTorch/TensorFlow'] }
    ],
    'UI/UX Designer': [
        { id: 'ui1', title: 'Design Principles', topics: ['Typography', 'Color Theory', 'Grid Systems'] },
        { id: 'ui2', title: 'Design Tools', topics: ['Figma', 'Prototyping', 'Wireframes'] },
        { id: 'ui3', title: 'User Research', topics: ['Testing', 'Personas', 'User Flows'] },
        { id: 'ui4', title: 'High-Fidelity UI', topics: ['Motion Design', 'Design Systems'] }
    ]
};

const StudentDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRole, setSelectedRole] = useState(user?.learningRole || '');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, histRes, recRes] = await Promise.all([
                    progress.getDashboardStats(),
                    progress.getDashboardHistory(),
                    courses.getRecommendations()
                ]);
                setStats(statsRes.data);
                setHistory(histRes.data);
                setRecommendations(recRes.data);
            } catch (err) {
                console.error('Failed to fetch dashboard stats', err);
            }
            setLoading(false);
        };
        fetchDashboardData();
    }, []);

    const handleRoleUpdate = async (role) => {
        try {
            await auth.updateRole(role);
            setSelectedRole(role);
            // Re-fetch recommendations after role change
            const recRes = await courses.getRecommendations();
            setRecommendations(recRes.data);
        } catch (error) {
            console.error('Failed to update role', error);
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome back, {user?.name.split(' ')[0]} 👋</h1>
                <p>Continue your learning journey</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon" style={{ color: 'var(--accent-secondary)' }}>
                        <BookOpen size={28} />
                    </div>
                    <h3>{stats?.coursesInProgress || 0}</h3>
                    <p>Active Courses</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ color: 'var(--success)' }}>
                        <Trophy size={28} />
                    </div>
                    <h3>{stats?.totalLessonsCompleted || 0}</h3>
                    <p>Lessons Done</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#fdcb6e' }}>
                        <Clock size={28} />
                    </div>
                    <h3>24h</h3>
                    <p>Time Learned</p>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ color: 'var(--info)' }}>
                        <Award size={28} />
                    </div>
                    <h3>{stats?.certificatesEarned || 0}</h3>
                    <p>Certificates</p>
                </div>
            </div>

            {/* Learning History Line Graph */}
            {!loading && history.length > 0 && (
                <div className="chart-container" style={{ width: '100%', height: 350, background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-glass)', marginBottom: '32px' }}>
                    <h3 style={{ marginBottom: '24px', fontSize: '1.2rem' }}>Progress History</h3>
                    <ResponsiveContainer width="100%" height="90%">
                        <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="date" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                            <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-glass)', borderRadius: '8px', color: 'var(--text-primary)' }}
                                itemStyle={{ color: 'var(--accent-secondary)' }}
                            />
                            <Line type="monotone" dataKey="score" name="XP Earned" stroke="var(--accent-primary)" strokeWidth={3} dot={{ r: 5, fill: 'var(--accent-secondary)', strokeWidth: 0 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Personalized Route Map section */}
            <div className="route-map-section" style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-glass)', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                    <div className="feature-icon" style={{ width: 40, height: 40, margin: 0, fontSize: '1.2rem' }}><Target size={20} color="white" /></div>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0 }}>Personalized Route Map</h2>
                </div>

                {!selectedRole ? (
                    <div className="role-selector" style={{ textAlign: 'center', padding: '24px 0' }}>
                        <h3 style={{ marginBottom: '16px' }}>Select your career goal to get personalized course recommendations</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                            {ROLES.map(r => (
                                <button key={r} onClick={() => handleRoleUpdate(r)} className="btn btn-secondary">
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                            <p>Showing your route map for: <strong style={{ color: 'var(--accent-secondary)' }}>{selectedRole}</strong></p>
                            <button onClick={() => setSelectedRole('')} className="btn btn-sm btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Change Role</button>
                        </div>

                        {/* Visual Flowchart Roadmap */}
                        <div className="roadmap-flowchart" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '40px',
                            position: 'relative',
                            paddingLeft: '20px',
                            marginBottom: '48px'
                        }}>
                            {ROADMAP_DATA[selectedRole]?.map((step, index) => (
                                <div key={step.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', position: 'relative' }}>
                                    {/* Connection Line */}
                                    {index < ROADMAP_DATA[selectedRole].length - 1 && (
                                        <div style={{
                                            position: 'absolute',
                                            left: '19px',
                                            top: '40px',
                                            bottom: '-40px',
                                            width: '2px',
                                            background: 'linear-gradient(to bottom, var(--accent-primary), transparent)',
                                            zIndex: 0
                                        }}></div>
                                    )}

                                    {/* Node */}
                                    <div style={{
                                        minWidth: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: 'var(--accent-primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        boxShadow: '0 0 15px var(--accent-primary-glow)',
                                        zIndex: 1
                                    }}>
                                        {index + 1}
                                    </div>

                                    {/* Step Details */}
                                    <div className="roadmap-step-card" style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid var(--border-glass)',
                                        borderRadius: '12px',
                                        padding: '20px',
                                        flex: 1,
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(10px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                                        onClick={() => navigate(`/quiz/${selectedRole}/${encodeURIComponent(step.title)}`)}
                                    >
                                        <div>
                                            <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-primary)' }}>{step.title}</h4>
                                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                {step.topics.map(t => (
                                                    <span key={t} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px' }}>{t}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <button className="btn btn-sm btn-primary" style={{ padding: '8px 16px' }}>Take Quiz</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h3 style={{ marginBottom: '24px', fontSize: '1.2rem' }}>Recommended Courses for this path:</h3>
                        {recommendations.length > 0 ? (
                            <div className="courses-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                                {recommendations.map((course) => (
                                    <div key={course._id} className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
                                        <div className="course-card-image-wrapper">
                                            <img src={course.thumbnail} alt={course.title} className="course-card-image" style={{ height: 160 }} />
                                        </div>
                                        <div className="course-card-content" style={{ padding: '20px' }}>
                                            <span className="course-card-category">{course.category}</span>
                                            <h3 style={{ fontSize: '1.1rem', margin: '8px 0', minHeight: '48px' }}>{course.title}</h3>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>⭐ {course.rating.toFixed(1)}</span>
                                                <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>${course.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ color: 'var(--text-secondary)' }}>You have enrolled in all recommended courses for this role!</p>
                        )}
                    </div>
                )}
            </div>

            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>My Learning</h2>
                <Link to="/courses" className="btn btn-secondary btn-sm">Browse More →</Link>
            </div>

            {loading ? (
                <div className="loading"><div className="spinner"></div></div>
            ) : stats?.progressList?.length > 0 ? (
                <div className="courses-grid">
                    {stats.progressList.map((progressObj) => (
                        <div key={progressObj.courseId} className="course-card">
                            <div className="course-card-image-wrapper" onClick={() => navigate(`/courses/${progressObj.courseId}/learn`)}>
                                <img
                                    src={progressObj.thumbnail || `https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&auto=format&fit=crop`}
                                    alt={progressObj.courseTitle}
                                    className="course-card-image"
                                />
                                {progressObj.percentComplete === 0 && (
                                    <div className="course-card-badge">New</div>
                                )}
                            </div>

                            <div className="course-card-content">
                                <h3>{progressObj.courseTitle}</h3>

                                <div className="progress-container">
                                    <div className="progress-header">
                                        <span className="progress-label">Progress</span>
                                        <span className="progress-value">{progressObj.percentComplete}%</span>
                                    </div>
                                    <div className="progress-bar-bg">
                                        <div
                                            className={`progress-bar-fill ${progressObj.isCertified ? 'certified' : ''}`}
                                            style={{ width: `${progressObj.percentComplete}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="course-actions">
                                    <button
                                        onClick={() => navigate(`/courses/${progressObj.courseId}/learn`)}
                                        className="btn btn-primary"
                                    >
                                        {progressObj.percentComplete === 0 ? 'Start Course' : 'Resume Learning'}
                                    </button>

                                    {progressObj.isCertified && (
                                        <button className="btn btn-certificate">
                                            <Award size={18} /> Certificate
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h3>No courses yet</h3>
                    <p>Start exploring our catalog and enroll in your first course to begin your learning journey.</p>
                    <Link to="/courses" className="btn btn-primary" style={{ marginTop: '16px' }}>
                        Explore Courses
                    </Link>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
