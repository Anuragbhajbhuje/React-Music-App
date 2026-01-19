// Audio URL utilities for handling different types of audio sources

export const getAudioType = (url) => {
  if (!url) return 'none';
  
  if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
    return 'youtube';
  }
  
  if (url.includes('spotify.com/track/') || url.includes('spotify.com/album/')) {
    return 'spotify';
  }
  
  // Check for direct audio file extensions
  const audioExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.aac'];
  const lowerUrl = url.toLowerCase();
  if (audioExtensions.some(ext => lowerUrl.includes(ext))) {
    return 'direct';
  }
  
  return 'unknown';
};

export const canPlayDirectly = (url) => {
  const type = getAudioType(url);
  return type === 'direct';
};

export const isExternalLink = (url) => {
  const type = getAudioType(url);
  return type === 'youtube' || type === 'spotify';
};

export const getYouTubeEmbedUrl = (url) => {
  if (!url.includes('youtube.com') && !url.includes('youtu.be')) return null;
  
  let videoId = '';
  
  if (url.includes('youtube.com/watch?v=')) {
    videoId = url.split('v=')[1].split('&')[0];
  } else if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1].split('?')[0];
  }
  
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1&fs=1&cc_load_policy=0&iv_load_policy=3&autohide=0&start=0` : null;
};

export const getSpotifyEmbedUrl = (url) => {
  if (!url.includes('spotify.com/track/')) return null;
  
  const trackId = url.split('track/')[1].split('?')[0];
  return trackId ? `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0&autoplay=1&controls=1` : null;
};

export const formatAudioUrlForDisplay = (url) => {
  const type = getAudioType(url);
  
  switch (type) {
    case 'youtube':
      return '📺 YouTube Video';
    case 'spotify':
      return '🎵 Spotify Track';
    case 'direct':
      return '🎧 Audio File';
    default:
      return '❓ Unknown Source';
  }
};