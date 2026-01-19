import axios from 'axios';

const API_BASE_URL = 'http://localhost:3005/songs';

const songService = {
  // Get all songs
  getAllSongs: async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching songs:', error);
      throw error;
    }
  },

  // Get song by ID
  getSongById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching song with id ${id}:`, error);
      throw error;
    }
  },

  // Create new song
  createSong: async (songData) => {
    try {
      const response = await axios.post(API_BASE_URL, songData);
      return response.data;
    } catch (error) {
      console.error('Error creating song:', error);
      throw error;
    }
  },

  // Update existing song
  updateSong: async (id, songData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, songData);
      return response.data;
    } catch (error) {
      console.error(`Error updating song with id ${id}:`, error);
      throw error;
    }
  },

  // Delete song
  deleteSong: async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
    } catch (error) {
      console.error(`Error deleting song with id ${id}:`, error);
      throw error;
    }
  },
};

export default songService;
