import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, LogOut, User as UserIcon } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to={user ? (user.role === 'admin' ? '/admin' : '/student') : '/'} className="navbar-logo">
          <Compass className="logo-icon" size={28} />
          <span>PathFinder</span>
        </Link>
        
        <div className="navbar-links">
          {!user && (
            <>
              <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
              <Link to="/login" className={`nav-link ${isActive('/login')}`}>Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}

          {user && user.role === 'student' && (
            <>
              <Link to="/student" className={`nav-link ${isActive('/student')}`}>Dashboard</Link>
              <Link to="/student/assessments" className={`nav-link ${isActive('/student/assessments')}`}>Assessments</Link>
              <Link to="/student/results" className={`nav-link ${isActive('/student/results')}`}>Results</Link>
              <Link to="/student/profile" className={`nav-link ${isActive('/student/profile')}`}>Profile</Link>
            </>
          )}

          {user && user.role === 'admin' && (
            <>
              <Link to="/admin" className={`nav-link ${isActive('/admin')}`}>Admin Panel</Link>
              <Link to="/admin/assessments" className={`nav-link ${isActive('/admin/assessments')}`}>Assessments</Link>
              <Link to="/admin/requests" className={`nav-link ${isActive('/admin/requests')}`}>Requests</Link>
              <Link to="/admin/careers" className={`nav-link ${isActive('/admin/careers')}`}>Careers</Link>
            </>
          )}

          {user && (
            <div className="user-menu flex items-center gap-4">
              <span className="user-name">
                <UserIcon size={18} />
                {user.name} ({user.role})
              </span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
