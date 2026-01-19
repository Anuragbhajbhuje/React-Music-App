import React from 'react';

const Settings = () => {
  return (
    <div className="settings-section">
      <h1 className="content-title">Settings</h1>
      <p className="content-subtitle">Customize your TuneStream experience</p>
      
      <div className="settings-grid">
        <div className="setting-card">
          <span className="setting-icon">🎨</span>
          <h3>Theme</h3>
          <p>Customize app appearance</p>
        </div>
        <div className="setting-card">
          <span className="setting-icon">🔊</span>
          <h3>Audio Quality</h3>
          <p>Adjust playback settings</p>
        </div>
        <div className="setting-card">
          <span className="setting-icon">📱</span>
          <h3>Notifications</h3>
          <p>Manage app notifications</p>
        </div>
        <div className="setting-card">
          <span className="setting-icon">👤</span>
          <h3>Account</h3>
          <p>Manage your profile</p>
        </div>
        <div className="setting-card">
          <span className="setting-icon">🔒</span>
          <h3>Privacy</h3>
          <p>Control your privacy settings</p>
        </div>
        <div className="setting-card">
          <span className="setting-icon">💾</span>
          <h3>Storage</h3>
          <p>Manage downloaded music</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;