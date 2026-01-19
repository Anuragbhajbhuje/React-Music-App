import React, { useState, useEffect } from 'react';
import songService from '../services/songService';
import { getAudioType, canPlayDirectly, isExternalLink } from '../utils/audioUtils';
import EmbeddedPlayer from './EmbeddedPlayer';

function SongCard({ song, onEdit, onDelete, onView, onFavoriteToggle }) {
  const { id, title, artist, album, duration, year, photo, audioUrl } = song;

  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);
  const [isFavorite, setIsFavorite] = useState(song.isFavorite || false);
  const [imageError, setImageError] = useState(false);
  const [showEmbeddedPlayer, setShowEmbeddedPlayer] = useState(false);

  // Sync favorite state when song prop changes
  useEffect(() => {
    setIsFavorite(song.isFavorite || false);
  }, [song.isFavorite]);

  // Reset image error when song photo changes
  useEffect(() => {
    setImageError(false);
  }, [photo]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [audio]);

  const handlePlay = () => {
    if (isPlaying) {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      setIsPlaying(false);
    } else {
      if (!audioUrl || audioUrl.trim() === '') {
        alert('No audio file available for this song. Please add an audio URL.');
        return;
      }

      // Check if it's YouTube or Spotify link - show embedded player
      if (isExternalLink(audioUrl)) {
        setShowEmbeddedPlayer(true);
        return;
      }

      // Only try to play direct audio files
      if (!canPlayDirectly(audioUrl)) {
        alert('Cannot play this audio source directly. Please use a direct audio file URL.');
        return;
      }

      try {
        const newAudio = new Audio();

        // Cross-origin for external URLs
        if (audioUrl.startsWith('http')) {
          newAudio.crossOrigin = 'anonymous';
        }

        newAudio.onerror = () => {
          console.error('Error loading audio:', audioUrl);
          alert(`Failed to load audio from: ${audioUrl}\nTry using a direct MP3 link or place the file in /public/songs/ folder.`);
          setIsPlaying(false);
        };

        newAudio.src = audioUrl;

        newAudio.play().then(() => {
          setAudio(newAudio);
          setIsPlaying(true);

          newAudio.onended = () => setIsPlaying(false);
        }).catch(error => {
          console.error('Error playing audio:', error);
          let errorMessage = 'Failed to play audio.';
          if (error.name === 'NotAllowedError') {
            errorMessage = 'Audio playback blocked by browser. Interact with the page first.';
          } else if (error.name === 'NotSupportedError') {
            errorMessage = 'Audio format not supported. Use MP3, WAV, or OGG.';
          } else if (audioUrl.startsWith('http')) {
            errorMessage = `Cannot play external audio from: ${audioUrl}\nUse a direct audio file link or host in /public/songs/.`;
          }
          alert(errorMessage);
          setIsPlaying(false);
        });
      } catch (error) {
        console.error('Error creating audio:', error);
        alert('Failed to create audio player. Check the audio URL format.');
        setIsPlaying(false);
      }
    }
  };

  const handleFavoriteToggle = async (e) => {
    e.stopPropagation();
    const newFavoriteStatus = !isFavorite;
    
    // Optimistic UI update
    setIsFavorite(newFavoriteStatus);
    if (onFavoriteToggle) onFavoriteToggle(id, newFavoriteStatus);

    try {
      await songService.updateSong(id, { ...song, isFavorite: newFavoriteStatus });
      console.log('Favorite updated successfully');
    } catch (error) {
      console.error('Error updating favorite:', error);
      alert('Failed to update favorite status. Make sure JSON server is running on port 3005.');
      setIsFavorite(!newFavoriteStatus); // revert
      if (onFavoriteToggle) onFavoriteToggle(id, !newFavoriteStatus);
    }
  };

  const handleImageError = () => setImageError(true);

  const getImageSrc = () => {
    if (imageError || !photo || photo.trim() === '') {
      return '/default-song-image.png'; // place a default image in public folder
    }
    return photo;
  };

  return (
    <>
      <div className="song-card">
        <div className="song-image">
          <img 
            src={getImageSrc()} 
            alt={title} 
            onError={handleImageError} 
            crossOrigin="anonymous" 
            referrerPolicy="no-referrer" 
          />
          <button 
            className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
            onClick={handleFavoriteToggle}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          <div className="play-overlay">
            <button 
              className={`play-btn ${isPlaying ? 'playing' : ''}`}
              onClick={handlePlay}
            >
              {isPlaying ? '⏸️' : '▶️'}
            </button>
          </div>
        </div>

        <div className="song-info">
          <h3 className="song-title">{title}</h3>
          <p className="song-artist">{artist}</p>
          <p className="song-album">{album}</p>
          <div className="song-details">
            <span className="song-duration">{duration}</span>
            <span className="song-year">{year}</span>
          </div>
        </div>

        <div className="song-actions">
          <button 
            className="action-btn view-btn"
            onClick={() => onView(song)}
            title="View Details"
          >
            👁️
          </button>
          <button 
            className="action-btn edit-btn"
            onClick={() => onEdit(song)}
            title="Edit Song"
          >
            ✏️
          </button>
          <button 
            className="action-btn delete-btn"
            onClick={() => onDelete(id)}
            title="Delete Song"
          >
            🗑️
          </button>
        </div>
      </div>

      {showEmbeddedPlayer && (
        <EmbeddedPlayer 
          audioUrl={audioUrl}
          onClose={() => setShowEmbeddedPlayer(false)}
        />
      )}
    </>
  );
}

export default SongCard;
