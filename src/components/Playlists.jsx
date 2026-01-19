import React from 'react';

const Playlists = () => {
  return (
    <div className="playlists-section">
      <h1 className="content-title">My Playlists</h1>
      <p className="content-subtitle">Organize your music your way</p>
      
      <div className="empty-state">
        <span className="empty-state-icon">🎼</span>
        <p className="empty-state-text">
          No playlists created yet.<br />
          Create your first playlist to organize your favorite songs!
        </p>
        <button className="cta-button">
          <span className="cta-icon">➕</span>
          Create Playlist
        </button>
      </div>
    </div>
  );
};

export default Playlists;