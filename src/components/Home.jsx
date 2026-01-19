import React, { useState, useEffect } from 'react';
import songService from '../services/songService';
import SongCard from './SongCard';

const Home = ({ onViewSong, onEditSong, onAddSong, globalSearchQuery }) => {
  const [songs, setSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSongs();
  }, []);

  useEffect(() => {
    filterSongs();
  }, [songs, globalSearchQuery]);

  const fetchSongs = async () => {
    try {
      setLoading(true);
      const songsData = await songService.getAllSongs();
      setSongs(songsData);
    } catch (error) {
      console.error('Error fetching songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSongs = () => {
    if (!globalSearchQuery || !globalSearchQuery.trim()) {
      setFilteredSongs(songs);
      return;
    }

    const query = globalSearchQuery.toLowerCase();
    const filtered = songs.filter(song => 
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query) ||
      song.genre.toLowerCase().includes(query)
    );
    setFilteredSongs(filtered);
  };

  const handleDelete = async (songId) => {
    if (window.confirm('Are you sure you want to delete this song?')) {
      try {
        await songService.deleteSong(songId);
        setSongs(songs.filter(song => song.id !== songId));
      } catch (error) {
        console.error('Error deleting song:', error);
      }
    }
  };

  return (
    <div className="home-section">
      <div className="welcome-header">
        <h1 className="content-title">Welcome to TuneStream</h1>
        <p className="content-subtitle">Discover and manage your music collection</p>
      </div>
      
      <div className="quick-actions">
        <div className="action-card" onClick={onAddSong}>
          <span className="action-icon">🎵</span>
          <h3>Add Songs</h3>
          <p>Upload new music to your library</p>
        </div>
        <div className="action-card">
          <span className="action-icon">📋</span>
          <h3>Create Playlist</h3>
          <p>Organize your favorite tracks</p>
        </div>
        <div className="action-card">
          <span className="action-icon">🔍</span>
          <h3>Browse Music</h3>
          <p>Explore your music collection</p>
        </div>
      </div>

      <div className="songs-section">
        <h2 className="section-title">
          {globalSearchQuery ? `Search Results` : 'Latest Songs'}
        </h2>
        {loading ? (
          <div className="loading-spinner">
            <span className="spinner">🎵</span>
            <p>Loading songs...</p>
          </div>
        ) : (
          <>
            {globalSearchQuery && (
              <div className="search-results-info">
                <p>
                  {filteredSongs.length > 0 
                    ? `Found ${filteredSongs.length} song${filteredSongs.length !== 1 ? 's' : ''} for "${globalSearchQuery}"`
                    : `No songs found for "${globalSearchQuery}"`
                  }
                </p>
              </div>
            )}
            
            <div className="songs-grid">
              {filteredSongs.length > 0 ? (
                filteredSongs.map(song => (
                  <SongCard
                    key={song.id}
                    song={song}
                    onView={onViewSong}
                    onEdit={onEditSong}
                    onDelete={handleDelete}
                    onFavoriteToggle={fetchSongs}
                  />
                ))
              ) : globalSearchQuery ? (
                <div className="no-results">
                  <span className="no-results-icon">🎵</span>
                  <h3>No songs found</h3>
                  <p>Try searching with different keywords or check your spelling.</p>
                </div>
              ) : (
                filteredSongs.map(song => (
                  <SongCard
                    key={song.id}
                    song={song}
                    onView={onViewSong}
                    onEdit={onEditSong}
                    onDelete={handleDelete}
                    onFavoriteToggle={fetchSongs}
                  />
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;