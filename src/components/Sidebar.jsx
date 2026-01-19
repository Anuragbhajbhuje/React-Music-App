import React from 'react';

function Sidebar({ activeMenu, onMenuClick }) {
  const menuItems = [
    { id: 'home', icon: '🏠', text: 'Home' },
    { id: 'library', icon: '📚', text: 'Library' },
    { id: 'favorites', icon: '❤️', text: 'Favorites' },
    { id: 'playlists', icon: '📝', text: 'Playlists' },
    { id: 'settings', icon: '⚙️', text: 'Settings' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
            onClick={() => onMenuClick(item.id)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-text">{item.text}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;