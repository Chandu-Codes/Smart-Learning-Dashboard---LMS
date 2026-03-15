import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
    return (
        <Link to={`/courses/${course._id}`} className="course-card">
            <div className="course-card-image-wrapper">
                <img
                    className="course-card-image"
                    src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                    alt={course.title}
                />
                <span className="course-card-badge">{course.level}</span>
            </div>
            <div className="course-card-content">
                <div className="course-card-category">{course.category}</div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-card-meta">
                    <span>👤 {course.instructor}</span>
                    <span>📚 {course.lessons?.length || 0} lessons</span>
                    <span className="course-card-price">
                        {course.price === 0 ? 'Free' : `$${course.price}`}
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
