import React, { useState } from 'react';
import { getAudioType, getYouTubeEmbedUrl, getSpotifyEmbedUrl } from '../utils/audioUtils';

const EmbeddedPlayer = ({ audioUrl, onClose }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const audioType = getAudioType(audioUrl);
  
  const getEmbedUrl = () => {
    switch (audioType) {
      case 'youtube':
        return getYouTubeEmbedUrl(audioUrl);
      case 'spotify':
        return getSpotifyEmbedUrl(audioUrl);
      default:
        return null;
    }
  };

  const embedUrl = getEmbedUrl();

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleOpenOriginal = () => {
    window.open(audioUrl, '_blank');
  };

  if (!embedUrl) {
    return (
      <div className="embedded-player-overlay">
        <div className="embedded-player-container">
          <div className="player-header">
            <h3>Cannot Embed</h3>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>
          <p>This audio source cannot be embedded. Opening in new tab...</p>
          <button className="open-original-btn" onClick={handleOpenOriginal}>
            Open Original Link
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`embedded-player-overlay ${isFullscreen ? 'fullscreen' : ''}`}>
      <div className={`embedded-player-container ${isFullscreen ? 'fullscreen-container' : ''}`}>
        <div className="player-header">
          <h3>
            {audioType === 'youtube' ? '📺 YouTube Player' : '🎵 Spotify Player'}
          </h3>
          <div className="player-controls">
            <button className="control-btn" onClick={handleFullscreen} title="Toggle Fullscreen">
              {isFullscreen ? '🗗' : '🗖'}
            </button>
            <button className="control-btn" onClick={handleOpenOriginal} title="Open Original">
              🔗
            </button>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>
        </div>
        <div className="player-content">
          <iframe
            src={embedUrl}
            width="100%"
            height={isFullscreen ? '80vh' : (audioType === 'youtube' ? '400' : '200')}
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            title={`${audioType} player`}
          ></iframe>
        </div>
        <div className="player-info">
          <p className="player-tip">
            {audioType === 'youtube' 
              ? '💡 Tip: Use YouTube controls for full playback. Click 🔗 to open in YouTube for better experience.'
              : '💡 Tip: Use Spotify controls for full playback. Click 🔗 to open in Spotify for better experience.'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmbeddedPlayer;