import React, { useState } from 'react';

function Navbar({ onLogout, onSearch }) {
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      {/* Professional Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <div className="app-logo">
            <span className="logo-icon">🎵</span>
            <span className="logo-text">TuneStream</span>
          </div>
        </div>
        
        <div className="navbar-center">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search songs, artists, albums..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (onSearch) {
                  onSearch(e.target.value);
                }
              }}
            />
            {searchQuery && (
              <button 
                className="clear-search-btn"
                onClick={() => {
                  setSearchQuery('');
                  if (onSearch) {
                    onSearch('');
                  }
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
        
        <div className="navbar-right">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <span className="profile-icon">👤</span>
            <span className="profile-text">Profile</span>
          </button>
          <button 
            className="logout-btn"
            onClick={onLogout}
          >
            <span className="logout-icon">🚪</span>
            Logout
          </button>
        </div>
      </nav>

      {/* Profile Dropdown */}
      {showProfile && (
        <div className="profile-dropdown">
          <div className="profile-content">
            <div className="profile-header">
              <span className="profile-avatar">👤</span>
              <h3 className="profile-greeting">Hello Admin!</h3>
            </div>
            <div className="profile-info">
              <div className="info-item">
                <span className="info-label">Username:</span>
                <span className="info-value">Admin</span>
              </div>
              <div className="info-item">
                <span className="info-label">Password:</span>
                <span className="info-value">Admin@123</span>
              </div>
            </div>
            <button 
              className="close-profile-btn"
              onClick={() => setShowProfile(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;