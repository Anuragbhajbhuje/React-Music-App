import React, { useState } from 'react';
import songService from '../services/songService';

const AddSong = ({ onClose, onSongAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    duration: '',
    genre: '',
    year: '',
    photo: '',
    audioUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop');

  const validateImageUrl = (url) => {
    if (!url) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext)) || lowerUrl.includes('unsplash.com') || lowerUrl.includes('images.');
  };

  const validateAudioUrl = (url) => {
    if (!url) return false;
    // Accept YouTube, Spotify, or direct audio file URLs
    if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) return true;
    if (url.includes('spotify.com/track/') || url.includes('spotify.com/album/')) return true;
    
    // For direct audio files
    if (!url.startsWith('http')) return false;
    const audioExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.aac'];
    const lowerUrl = url.toLowerCase();
    return audioExtensions.some(ext => lowerUrl.includes(ext));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // If photo URL is changed, update preview
    if (name === 'photo') {
      if (value && !validateImageUrl(value)) {
        console.warn('Image URL may not be valid. Make sure it\'s a direct link to an image file.');
      }
      setPreviewImage(value || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop');
    }

    // Validate audio URL
    if (name === 'audioUrl' && value) {
      if (!validateAudioUrl(value)) {
        console.warn('URL may not be valid. Use YouTube links, Spotify links, or direct audio file URLs ending with .mp3, .wav, etc.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newSong = await songService.createSong({
        ...formData,
        year: parseInt(formData.year) || new Date().getFullYear(),
        isFavorite: false
      });
      
      onSongAdded(newSong);
      onClose();
    } catch (error) {
      console.error('Error adding song:', error);
      alert('Failed to add song. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = () => {
    setPreviewImage('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop');
  };

  return (
    <div className="edit-song-page">
      <div className="edit-song-header">
        <button className="back-button" onClick={onClose}>
          ← Back to Library
        </button>
        <h1>Add New Song</h1>
      </div>

      <div className="edit-song-container">
        <div className="edit-form-section">
          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🎵</span>
                  Song Title
                </label>
                <input
                  type="text"
                  name="title"
                  className="form-input"
                  placeholder="Enter song title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🎤</span>
                  Artist
                </label>
                <input
                  type="text"
                  name="artist"
                  className="form-input"
                  placeholder="Enter artist name"
                  value={formData.artist}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">💿</span>
                  Album
                </label>
                <input
                  type="text"
                  name="album"
                  className="form-input"
                  placeholder="Enter album name"
                  value={formData.album}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">⏱️</span>
                  Duration
                </label>
                <input
                  type="text"
                  name="duration"
                  className="form-input"
                  placeholder="e.g., 3:45"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🎭</span>
                  Genre
                </label>
                <select
                  name="genre"
                  className="form-input"
                  value={formData.genre}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Genre</option>
                  <option value="Bollywood">Bollywood</option>
                  <option value="Classic Bollywood">Classic Bollywood</option>
                  <option value="Pop">Pop</option>
                  <option value="Rock">Rock</option>
                  <option value="Classical">Classical</option>
                  <option value="Folk">Folk</option>
                  <option value="Devotional">Devotional</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📅</span>
                  Year
                </label>
                <input
                  type="number"
                  name="year"
                  className="form-input"
                  placeholder="e.g., 2023"
                  min="1900"
                  max="2030"
                  value={formData.year}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <span className="label-icon">🖼️</span>
                Album Art URL
              </label>
              <input
                type="url"
                name="photo"
                className="form-input"
                placeholder="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
                value={formData.photo}
                onChange={handleInputChange}
                required
                style={{
                  borderColor: formData.photo && !validateImageUrl(formData.photo) ? '#ff6b6b' : undefined
                }}
              />
              <p className="form-help">
                Paste a direct image URL (must end with .jpg, .png, .webp, etc.). Try Unsplash or other image hosting services. Preview updates automatically.
              </p>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <span className="label-icon">🎧</span>
                Audio URL
              </label>
              <input
                type="url"
                name="audioUrl"
                className="form-input"
                placeholder="YouTube: https://www.youtube.com/watch?v=... | Spotify: https://open.spotify.com/track/... | Direct Audio: https://example.com/song.mp3"
                value={formData.audioUrl}
                onChange={handleInputChange}
                required
                style={{
                  borderColor: formData.audioUrl && !validateAudioUrl(formData.audioUrl) ? '#ff6b6b' : undefined
                }}
              />
              <p className="form-help">
                Paste Spotify track URL, or direct audio file URL. Examples:<br/>
                • Spotify: https://open.spotify.com/track/TRACK_ID<br/>
                • Audio File: https://example.com/song.mp3
              </p>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="save-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading-spinner">⏳</span>
                    Adding...
                  </>
                ) : (
                  <>
                    <span className="save-icon">➕</span>
                    Add Song
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="preview-section">
          <h3 className="preview-title">Preview</h3>
          <div className="song-preview-card">
            <div className="preview-image">
              <img 
                src={previewImage} 
                alt={formData.title || 'Song preview'}
                onError={handleImageError}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="preview-info">
              <h4 className="preview-song-title">{formData.title || 'Song Title'}</h4>
              <p className="preview-artist">{formData.artist || 'Artist Name'}</p>
              <p className="preview-album">{formData.album || 'Album Name'}</p>
              <div className="preview-details">
                <span className="preview-duration">{formData.duration || '0:00'}</span>
                <span className="preview-year">{formData.year || 'Year'}</span>
              </div>
              <span className="preview-genre">{formData.genre || 'Genre'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSong;
