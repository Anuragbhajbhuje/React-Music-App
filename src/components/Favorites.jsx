import React, { useState, useEffect } from 'react';
import songService from '../services/songService';
import SongCard from './SongCard';

const Favorites = () => {
  const [favoriteSongs, setFavoriteSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavoriteSongs();
  }, []);

  const fetchFavoriteSongs = async () => {
    try {
      setLoading(true);
      const allSongs = await songService.getAllSongs();
      const favorites = allSongs.filter(song => song.isFavorite === true);
      setFavoriteSongs(favorites);
    } catch (error) {
      console.error('Error fetching favorite songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (song) => {
    // This will be handled by parent component
    console.log('View song:', song);
  };

  const handleEdit = (song) => {
    // This will be handled by parent component
    console.log('Edit song:', song);
  };

  const handleDelete = async (songId) => {
    if (window.confirm('Are you sure you want to delete this song?')) {
      try {
        await songService.deleteSong(songId);
        setFavoriteSongs(favoriteSongs.filter(song => song.id !== songId));
      } catch (error) {
        console.error('Error deleting song:', error);
      }
    }
  };

  const handleFavoriteToggle = () => {
    // Refresh the favorites list when a song is unfavorited
    fetchFavoriteSongs();
  };

  return (
    <div className="favorites-section">
      <h1 className="content-title">Favorite Songs</h1>
      <p className="content-subtitle">Your most loved tracks</p>
      
      {loading ? (
        <div className="loading-spinner">
          <span className="spinner">💖</span>
          <p>Loading favorites...</p>
        </div>
      ) : favoriteSongs.length === 0 ? (
        <div className="favorites-content">
          <div className="empty-state">
            <span className="empty-state-icon">💖</span>
            <p className="empty-state-text">
              No favorite songs yet.<br />
              Start hearting songs you love to see them here!
            </p>
          </div>
        </div>
      ) : (
        <div className="songs-grid">
          {favoriteSongs.map(song => (
            <SongCard
              key={song.id}
              song={song}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;