import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bell } from 'lucide-react';
import { notifications as notifApi } from '../services/api';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifs, setShowNotifs] = useState(false);

    useEffect(() => {
        if (user) {
            fetchNotifications();
        }
    }, [user]);

    const fetchNotifications = async () => {
        try {
            const { data } = await notifApi.getUserNotifications();
            setNotifications(data.data);
            setUnreadCount(data.unreadCount);
        } catch (err) {
            console.error('Failed to load notifications');
        }
    };

    const handleRead = async (id) => {
        try {
            await notifApi.markAsRead(id);
            // Local state update
            setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) {
            console.error('Failed to mark read', err);
        }
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                <span style={{ color: "var(--accent-secondary)" }}>⚡</span> SmartLearn
            </Link>

            <ul className="navbar-links">
                <li><Link to="/" className={isActive('/')}>Home</Link></li>
                <li><Link to="/courses" className={isActive('/courses')}>Courses</Link></li>

                {user ? (
                    <>
                        {user.role === 'admin' && (
                            <li><Link to="/admin" className={isActive('/admin')}>Admin</Link></li>
                        )}
                        <li><Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link></li>

                        {/* Notification Bell */}
                        <li style={{ position: 'relative', margin: '0 8px' }}>
                            <button
                                onClick={() => setShowNotifs(!showNotifs)}
                                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', position: 'relative' }}
                            >
                                <Bell size={20} />
                                {unreadCount > 0 && (
                                    <span style={{
                                        position: 'absolute', top: '-4px', right: '-4px', background: 'var(--danger)',
                                        color: 'white', fontSize: '0.65rem', fontWeight: 'bold', width: '16px', height: '16px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%'
                                    }}>
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Dropdown */}
                            {showNotifs && (
                                <div style={{
                                    position: 'absolute', top: '100%', right: '-40px', width: '300px', background: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '12px 0',
                                    marginTop: '16px', boxShadow: 'var(--shadow-lg)', zIndex: 1000, maxHeight: '400px', overflowY: 'auto'
                                }}>
                                    <h4 style={{ padding: '0 16px', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Notifications</h4>
                                    {notifications.length === 0 ? (
                                        <p style={{ padding: '8px 16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>No recent notifications.</p>
                                    ) : (
                                        notifications.map(n => (
                                            <div
                                                key={n._id}
                                                onClick={() => !n.read && handleRead(n._id)}
                                                style={{
                                                    padding: '12px 16px', borderBottom: '1px solid var(--border-glass)',
                                                    background: n.read ? 'transparent' : 'rgba(108, 92, 231, 0.05)', cursor: n.read ? 'default' : 'pointer',
                                                    borderLeft: n.read ? '3px solid transparent' : '3px solid var(--accent-primary)'
                                                }}
                                            >
                                                <p style={{ fontSize: '0.85rem', marginBottom: '4px', color: n.read ? 'var(--text-secondary)' : 'var(--text-primary)' }}>{n.message}</p>
                                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(n.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </li>

                        <li>
                            <button onClick={logout} className="btn btn-secondary btn-sm" style={{ padding: '6px 16px' }}>
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login" className="btn btn-secondary btn-sm">Login</Link></li>
                        <li><Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
