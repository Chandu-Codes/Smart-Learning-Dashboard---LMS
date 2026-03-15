import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">⚡ SmartLearn</Link>
            <ul className="navbar-links">
                <li><Link to="/" className={isActive('/')}>Home</Link></li>
                <li><Link to="/courses" className={isActive('/courses')}>Courses</Link></li>
                {user ? (
                    <>
                        <li>
                            <Link
                                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                className={isActive(user.role === 'admin' ? '/admin' : '/dashboard')}
                            >
                                Dashboard
                            </Link>
                        </li>
                        <li>
                            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login" className={isActive('/login')}>Login</Link></li>
                        <li><Link to="/register" className="btn btn-primary btn-sm">Get Started</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
