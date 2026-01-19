import React, { useState, useEffect } from 'react';
import songService from '../services/songService';
import SongCard from './SongCard';

const Library = ({ onViewSong, onEditSong, onAddSong, globalSearchQuery }) => {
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
      console.log('🔄 Fetching songs from API...');
      const songsData = await songService.getAllSongs();
      console.log('✅ Songs fetched successfully:', songsData);
      setSongs(songsData);
    } catch (error) {
      console.error('❌ Error fetching songs:', error);
      console.error('Make sure JSON server is running on http://localhost:3005');
      // Show user-friendly error
      alert('Cannot connect to server. Please make sure JSON server is running on port 3005.');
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
    <div className="library-section">
      <h1 className="content-title">Music Library</h1>
      <p className="content-subtitle">Your complete music collection</p>
      
      {loading ? (
        <div className="loading-spinner">
          <span className="spinner">🎵</span>
          <p>Loading library...</p>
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
              songs.map(song => (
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
  );
};

export default Library;