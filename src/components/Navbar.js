import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?type=category&value=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCreatePost = () => {
    navigate('/create-blog');
  };

  const handleDashboard = () => {
    navigate('/dashboard');
  };

  const handleProfile = () => {
    navigate(`/profile/${user.userId}`);
  };

  const handleSearchPage = () => {
    navigate('/search');
  };

  const handleManageCategories = () => {
    navigate('/manage-categories');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-gradient shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Blogify</a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsMain" aria-controls="navbarsMain" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarsMain">
          <form className="ms-auto me-2 d-none d-md-block" onSubmit={handleSearch}>
            <div className="input-group">
              <span className="input-group-text bg-transparent text-white border-0">🔎</span>
              <input
                type="text"
                className="form-control bg-transparent text-white border-0"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ minWidth: 220 }}
              />
            </div>
          </form>

          {isAuthenticated ? (
            <ul className="navbar-nav align-items-center ms-2">
              <li className="nav-item d-none d-md-block">
                <button className="btn btn-sm btn-outline-light me-2" onClick={handleSearchPage}>Search</button>
              </li>
              <li className="nav-item">
                <button className="btn btn-sm btn-gradient me-2" onClick={handleCreatePost}>Write</button>
              </li>
              <li className="nav-item d-none d-md-block">
                <button className="btn btn-sm btn-outline-light me-2" onClick={handleDashboard}>Dashboard</button>
              </li>
              <li className="nav-item dropdown">
                <button className="btn btn-sm btn-outline-light dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                  {user?.userName || 'User'}
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><button className="dropdown-item" onClick={handleProfile}>Profile</button></li>
                  <li><button className="dropdown-item" onClick={handleManageCategories}>Manage Categories</button></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
                </ul>
              </li>
            </ul>
          ) : (
            <div className="ms-auto d-flex gap-2">
              <button className="btn btn-sm btn-outline-light" onClick={() => navigate('/login')}>Login</button>
              <button className="btn btn-sm btn-light" onClick={() => navigate('/register')}>Sign Up</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
