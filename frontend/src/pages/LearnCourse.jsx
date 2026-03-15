import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import VideoPlayer from '../components/VideoPlayer';
import { PlayCircle, CheckCircle, BrainCircuit, ArrowLeft, Trophy } from 'lucide-react';

const LearnCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [progress, setProgress] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCourseData();
    }, [id]);

    const fetchCourseData = async () => {
        try {
            const courseRes = await api.get(`/courses/${id}`);
            setCourse(courseRes.data);

            const progressRes = await api.progress.getCourseProgress(id);
            setProgress(progressRes.data);

            const quizRes = await api.quizzes.getCourseQuizzes(id);
            setQuizzes(quizRes.data);

            // Set initial lesson
            if (courseRes.data.lessons && courseRes.data.lessons.length > 0) {
                // Find first incomplete lesson, or just default to first lesson
                const firstIncomplete = courseRes.data.lessons.find(
                    l => !progressRes.data.completedLessons.includes(l._id)
                );
                setCurrentLesson(firstIncomplete || courseRes.data.lessons[0]);
            }
        } catch (error) {
            console.error('Failed to load learning data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLessonEnded = async () => {
        if (!currentLesson) return;

        try {
            // Optimitistic UI update
            const updatedCompleted = [...progress.completedLessons, currentLesson._id];
            const newPercent = Math.round((updatedCompleted.length / course.lessons.length) * 100);

            setProgress(prev => ({
                ...prev,
                completedLessons: updatedCompleted,
                percentComplete: newPercent,
                isCertified: newPercent >= 100 ? true : prev.isCertified
            }));

            // API call
            await api.progress.markLessonComplete(id, currentLesson._id);

            // Auto-advance
            const currentIndex = course.lessons.findIndex(l => l._id === currentLesson._id);
            if (currentIndex < course.lessons.length - 1) {
                // Find next lesson
                setTimeout(() => {
                    setCurrentLesson(course.lessons[currentIndex + 1]);
                }, 1500); // 1.5s delay to show checkmark
            }

        } catch (err) {
            console.error('Failed to mark complete', err);
        }
    };

    const isCompleted = (lessonId) => {
        return progress?.completedLessons?.includes(lessonId);
    };

    if (loading) return <div className="loading"><div className="spinner"></div></div>;

    if (!course) return <div className="empty-state"><h3>Course not found.</h3></div>;

    return (
        <div className="page-container" style={{ paddingTop: '80px', maxWidth: '1400px' }}>
            {/* Header */}
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button
                        onClick={() => navigate(`/courses/${id}`)}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '8px 12px', border: 'none', background: 'transparent' }}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{course.title}</h1>
                        <p>Instructor: {course.instructor.name}</p>
                    </div>
                </div>

                {/* Progress Tracker */}
                <div className="progress-header-dash">
                    <div className="progress-bar-bg">
                        <div
                            className={`progress-bar-fill ${progress?.isCertified ? 'certified' : ''}`}
                            style={{ width: `${progress?.percentComplete || 0}%` }}
                        ></div>
                    </div>
                    <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                        {progress?.percentComplete || 0}%
                    </span>
                    {progress?.isCertified && (
                        <Trophy size={20} color="var(--success)" />
                    )}
                </div>
            </div>

            <div className="learn-layout">
                {/* Main Content Area (Video) */}
                <div>
                    {currentLesson ? (
                        <div>
                            <VideoPlayer
                                url={currentLesson.videoUrl}
                                title={currentLesson.title}
                                onEnded={handleLessonEnded}
                            />

                            <div className="lesson-content-card">
                                <div className="lesson-content-header">
                                    <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{currentLesson.title}</h2>
                                    {isCompleted(currentLesson._id) ? (
                                        <span className="lesson-status completed">
                                            <CheckCircle size={16} /> Completed
                                        </span>
                                    ) : (
                                        <span className="lesson-status in-progress">
                                            <PlayCircle size={16} /> In Progress
                                        </span>
                                    )}
                                </div>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                                    {currentLesson.content || 'Select play to begin this lesson.'}
                                </p>

                                {/* Auto-advance notification */}
                                {isCompleted(currentLesson._id) && progress.percentComplete < 100 && (
                                    <div className="auto-advance-notice">
                                        <CheckCircle size={18} />
                                        Lesson marked complete. Up next...
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="video-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', borderStyle: 'dashed' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Select a lesson to begin</p>
                        </div>
                    )}
                </div>

                {/* Sidebar (Outlines / Outline / Quizzes) */}
                <div>
                    <div className="sidebar-card">
                        <h3>
                            <PlayCircle size={24} color="var(--accent-secondary)" />
                            Course Content
                        </h3>

                        <div className="playlist">
                            {course.lessons?.map((lesson, index) => {
                                const isActive = currentLesson?._id === lesson._id;
                                const completed = isCompleted(lesson._id);

                                return (
                                    <button
                                        key={lesson._id}
                                        onClick={() => setCurrentLesson(lesson)}
                                        className={`playlist-item ${isActive ? 'active' : ''} ${completed ? 'completed' : ''}`}
                                    >
                                        <div className={`playlist-item-icon ${completed ? 'check' : 'number'}`}>
                                            {completed ? <CheckCircle size={20} /> : index + 1}
                                        </div>
                                        <div className="playlist-item-info">
                                            <h4>{lesson.title}</h4>
                                            <p>
                                                <PlayCircle size={12} />
                                                {lesson.duration || '5:00'} min
                                            </p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quizzes Sidebar Section */}
                    {quizzes.length > 0 && (
                        <div className="sidebar-card" style={{ top: 'auto' }}>
                            <h3>
                                <BrainCircuit size={24} color="var(--info)" />
                                Assessments
                            </h3>

                            <div className="playlist">
                                {quizzes.map((quiz) => {
                                    const scoreObj = progress?.quizScores?.find(qs => qs.quiz === quiz._id);
                                    const isPassed = scoreObj?.passed;

                                    return (
                                        <div key={quiz._id} className={`quiz-card ${isPassed ? 'passed' : ''}`}>
                                            <h4>{quiz.title}</h4>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                {quiz.questions.length} questions • Passing: {quiz.passingScore}%
                                            </p>

                                            {scoreObj ? (
                                                <div className="quiz-card-score">
                                                    <span className={`score-badge ${isPassed ? 'passed' : 'failed'}`}>
                                                        Score: {scoreObj.scorePercentage}%
                                                    </span>
                                                    <button style={{ background: 'none', border: 'none', color: 'var(--accent-secondary)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                                                        Retake
                                                    </button>
                                                </div>
                                            ) : (
                                                <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '12px' }}>
                                                    Take Quiz
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LearnCourse;
