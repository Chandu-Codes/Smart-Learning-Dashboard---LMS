import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [level, setLevel] = useState('');

    useEffect(() => {
        fetchCourses();
    }, [category, level]);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const params = {};
            if (category) params.category = category;
            if (level) params.level = level;
            if (search) params.search = search;
            const { data } = await api.get('/courses', { params });
            setCourses(data);
        } catch (err) {
            console.error('Failed to fetch courses');
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchCourses();
    };

    return (
        <>
            <div className="page-container">
                <div className="page-header">
                    <h1>Explore Courses</h1>
                    <p>Discover courses that will elevate your skills to the next level</p>
                </div>

                <form onSubmit={handleSearch} className="search-filters">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="🔍 Search courses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="filter-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Mobile Development">Mobile Development</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Machine Learning">Machine Learning</option>
                        <option value="DevOps">DevOps</option>
                        <option value="Design">Design</option>
                        <option value="Business">Business</option>
                    </select>
                    <select
                        className="filter-select"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                    >
                        <option value="">All Levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                    <button type="submit" className="btn btn-primary">Search</button>
                </form>

                {loading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                    </div>
                ) : courses.length > 0 ? (
                    <div className="courses-grid">
                        {courses.map((course) => (
                            <CourseCard key={course._id} course={course} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <h3>No courses found</h3>
                        <p>Try a different search or check back later for new courses.</p>
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
};

export default Courses;
