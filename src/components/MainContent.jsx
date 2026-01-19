import React, { useState } from 'react';
import Home from './Home';
import Library from './Library';
import Favorites from './Favorites';
import Playlists from './Playlists';
import Settings from './Settings';
import ViewSong from './ViewSong';
import EditSong from './EditSong';
import AddSong from './AddSong';

function MainContent({ activeMenu, globalSearchQuery }) {
  const [selectedSong, setSelectedSong] = useState(null);
  const [showViewPage, setShowViewPage] = useState(false);
  const [showEditPage, setShowEditPage] = useState(false);
  const [showAddPage, setShowAddPage] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleView = (song) => {
    setSelectedSong(song);
    setShowViewPage(true);
    setShowEditPage(false);
    setShowAddPage(false);
  };

  const handleEdit = (song) => {
    setSelectedSong(song);
    setShowEditPage(true);
    setShowViewPage(false);
    setShowAddPage(false);
  };

  const handleAdd = () => {
    setSelectedSong(null);
    setShowAddPage(true);
    setShowViewPage(false);
    setShowEditPage(false);
  };

  const handleCloseView = () => {
    setSelectedSong(null);
    setShowViewPage(false);
  };

  const handleCloseEdit = () => {
    setSelectedSong(null);
    setShowEditPage(false);
  };

  const handleCloseAdd = () => {
    setShowAddPage(false);
  };

  const handleSongUpdated = () => {
    // Refresh the component to show updated data
    setRefreshKey(prev => prev + 1);
  };

  const handleSongAdded = () => {
    // Refresh the component to show new song
    setRefreshKey(prev => prev + 1);
  };
  const renderContent = () => {
    switch (activeMenu) {
      case 'home':
        return <Home key={refreshKey} onViewSong={handleView} onEditSong={handleEdit} onAddSong={handleAdd} globalSearchQuery={globalSearchQuery} />;
      case 'library':
        return <Library key={refreshKey} onViewSong={handleView} onEditSong={handleEdit} onAddSong={handleAdd} globalSearchQuery={globalSearchQuery} />;
      case 'favorites':
        return <Favorites globalSearchQuery={globalSearchQuery} />;
      case 'playlists':
        return <Playlists />;
      case 'settings':
        return <Settings />;
      default:
        return <Home key={refreshKey} onViewSong={handleView} onEditSong={handleEdit} onAddSong={handleAdd} globalSearchQuery={globalSearchQuery} />;
    }
  };

  // Show AddSong page if adding
  if (showAddPage) {
    return (
      <AddSong 
        onClose={handleCloseAdd}
        onSongAdded={handleSongAdded}
      />
    );
  }

  // Show EditSong page if editing
  if (showEditPage && selectedSong) {
    return (
      <EditSong 
        song={selectedSong} 
        onClose={handleCloseEdit}
        onSongUpdated={handleSongUpdated}
      />
    );
  }

  // Show ViewSong page if viewing
  if (showViewPage && selectedSong) {
    return <ViewSong song={selectedSong} onClose={handleCloseView} />;
  }

  return (
    <main className="content-area">
      {renderContent()}
    </main>
  );
}

export default MainContent;