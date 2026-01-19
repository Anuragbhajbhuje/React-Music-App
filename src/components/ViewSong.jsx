import React, { useState, useRef, useEffect } from 'react';
import EmbeddedPlayer from './EmbeddedPlayer';

const ViewSong = ({ song, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showEmbeddedPlayer, setShowEmbeddedPlayer] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateTime = () => setCurrentTime(audio.currentTime);
      const updateDuration = () => setDuration(audio.duration);
      const handleError = () => {
        console.error('Error loading audio in ViewSong:', song.audioUrl);
        setIsPlaying(false);
      };
      
      audio.addEventListener('timeupdate', updateTime);
      audio.addEventListener('loadedmetadata', updateDuration);
      audio.addEventListener('ended', () => setIsPlaying(false));
      audio.addEventListener('error', handleError);
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime);
        audio.removeEventListener('loadedmetadata', updateDuration);
        audio.removeEventListener('ended', () => setIsPlaying(false));
        audio.removeEventListener('error', handleError);
      };
    }
  }, [song.audioUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      // Check if audio URL exists
      if (!song.audioUrl || song.audioUrl.trim() === '') {
        alert('No audio file available for this song. Please add an audio URL.');
        return;
      }

      // Check if it's YouTube or Spotify link - show embedded player
      if (song.audioUrl.includes('youtube.com') || song.audioUrl.includes('youtu.be') || song.audioUrl.includes('spotify.com')) {
        setShowEmbeddedPlayer(true);
        return;
      }

      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(error => {
        console.error('Error playing audio:', error);
        let errorMessage = 'Failed to play audio.';
        
        if (error.name === 'NotAllowedError') {
          errorMessage = 'Audio playback blocked by browser. Please interact with the page first.';
        } else if (error.name === 'NotSupportedError') {
          errorMessage = 'Audio format not supported. Please use MP3, WAV, or OGG format.';
        } else if (song.audioUrl && song.audioUrl.startsWith('http')) {
          errorMessage = `Cannot play external audio from: ${song.audioUrl}\n\nTry:\n• Using a direct audio file link (ending in .mp3, .wav, etc.)\n• Placing the file in /public/songs/ folder\n• Using a CORS-enabled audio hosting service`;
        }
        
        alert(errorMessage);
        setIsPlaying(false);
      });
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!song) return null;

  return (
    <div className="view-song-page">
      <div className="view-song-header">
        <button className="back-button" onClick={onClose}>
          ← Back to Library
        </button>
        <h1>Now Playing</h1>
      </div>

      <div className="music-player-container">
        <div className="album-art-section">
          <div className="album-art-wrapper">
            <img 
              src={song.photo || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop'} 
              alt={song.title}
              className={`album-art ${isPlaying ? 'spinning' : ''}`}
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop';
              }}
            />
            <div className="play-overlay-large">
              <button 
                className={`play-btn-large ${isPlaying ? 'playing' : ''}`}
                onClick={togglePlay}
              >
                {isPlaying ? '⏸️' : '▶️'}
              </button>
            </div>
          </div>
        </div>

        <div className="song-info-section">
          <h2 className="song-title-large">{song.title || 'Unknown Title'}</h2>
          <p className="song-artist-large">By {song.artist || 'Unknown Artist'}</p>
          <p className="song-album-large">From "{song.album || 'Unknown Album'}"</p>
          
          <div className="song-details-container">
            <h3 className="details-heading">Song Information</h3>
            <div className="song-details-grid">
              <div className="detail-item">
                <span className="detail-label">🎵 Title:</span>
                <span className="detail-value">{song.title || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🎤 Artist:</span>
                <span className="detail-value">{song.artist || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">💿 Album:</span>
                <span className="detail-value">{song.album || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">⏱️ Duration:</span>
                <span className="detail-value">{song.duration || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🎭 Genre:</span>
                <span className="detail-value">{song.genre || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">📅 Year:</span>
                <span className="detail-value">{song.year || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🆔 Song ID:</span>
                <span className="detail-value">#{song.id || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🎶 Format:</span>
                <span className="detail-value">MP3 Audio</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Additional Details Section - Moved outside container */}
      <div className="additional-details-section">
        <div className="additional-info">
          <h4 className="info-heading">Additional Details</h4>
          <div className="info-grid">
            <div className="info-card">
              <span className="info-icon">🎵</span>
              <div className="info-content">
                <h5>Audio Quality</h5>
                <p>High Quality Streaming</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">📱</span>
              <div className="info-content">
                <h5>Compatibility</h5>
                <p>All Devices Supported</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">🌟</span>
              <div className="info-content">
                <h5>Status</h5>
                <p>Available for Streaming</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">💾</span>
              <div className="info-content">
                <h5>File Size</h5>
                <p>Optimized for Streaming</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">🔊</span>
              <div className="info-content">
                <h5>Bitrate</h5>
                <p>320 kbps</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">🎧</span>
              <div className="info-content">
                <h5>Playback</h5>
                <p>Instant Streaming</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="music-controls">
        <div className="progress-section">
          <span className="time-display">{formatTime(currentTime)}</span>
          <div className="progress-bar" onClick={handleSeek}>
            <div 
              className="progress-fill"
              style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
            ></div>
          </div>
          <span className="time-display">{formatTime(duration)}</span>
        </div>

        <div className="control-buttons">
          <button className="control-btn">⏮️</button>
          <button 
            className={`main-play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={togglePlay}
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button className="control-btn">⏭️</button>
        </div>

        <div className="volume-section">
          <span className="volume-icon">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
          />
        </div>
      </div>

      <audio
        ref={audioRef}
        src={song.audioUrl}
        preload="metadata"
        crossOrigin="anonymous"
      />

      {showEmbeddedPlayer && (
        <EmbeddedPlayer 
          audioUrl={song.audioUrl}
          onClose={() => setShowEmbeddedPlayer(false)}
        />
      )}
    </div>
  );
};

export default ViewSong;