import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

function App() {
  const [currentView, setCurrentView] = useState('welcome');
  const [activeMenu, setActiveMenu] = useState('home');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleOpenApp = () => {
    setCurrentView('signup');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Check credentials: username = Admin, password = Admin@123
    if (formData.username === 'Admin' && formData.password === 'Admin@123') {
      setCurrentView('admin-dashboard');
    } else {
      alert('Please enter valid username and password');
    }
  };

  const handleLogout = () => {
    setCurrentView('welcome');
    setFormData({ username: '', password: '' });
  };

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId);
  };

  const handleGlobalSearch = (query) => {
    setGlobalSearchQuery(query);
  };

  return (
    <div className="App">
      {currentView === 'welcome' && (
        <div className="welcome-screen">
          <div className="welcome-container">
            <h1 className="welcome-title">
              <span className="music-icon">🎵</span>
              Welcome to TuneStream
            </h1>
            <p className="welcome-subtitle">
              Choose your access type to continue
            </p>
            <div className="button-container">
              <button 
                className="access-btn admin-btn"
                onClick={handleOpenApp}
              >
                <span className="btn-icon">🎵</span>
                <span className="btn-text">Tap to Open App</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {currentView === 'signup' && (
        <div className="signup-screen">
          <div className="signup-container">
            <div className="signup-header">
              <h1 className="signup-title">
                <span className="music-icon">🎵</span>
                Sign In to TuneStream
              </h1>
              <p className="signup-subtitle">
                Enter your credentials to access the music library
              </p>
            </div>
            
            <form onSubmit={handleLogin} className="signup-form">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">👤</span>
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  className="form-input"
                  placeholder="Enter username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🔒</span>
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  className="form-input"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button type="submit" className="login-btn">
                <span className="btn-icon">🚀</span>
                Sign In
              </button>
            </form>



            <button 
              className="back-btn"
              onClick={() => setCurrentView('welcome')}
            >
              ← Back to Welcome
            </button>
          </div>
        </div>
      )}

      {currentView === 'admin-dashboard' && (
        <div className="main-app">
          <Navbar onLogout={handleLogout} onSearch={handleGlobalSearch} />
          
          <div className="main-content">
            <Sidebar activeMenu={activeMenu} onMenuClick={handleMenuClick} />
            <MainContent activeMenu={activeMenu} globalSearchQuery={globalSearchQuery} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;