// src/services/recommendationApi.js
import axios from 'axios';

const API_BASE = '/api/students';

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  },
});

export const submitProfile = async (payload) => {
  console.log('🔵 Submitting profile with PUT...');
  const response = await axios.put(
    `${API_BASE}/profile/update/`,
    payload,
    getAuthHeaders()
  );
  return response.data;
};

export const fetchRecommendations = async () => {
  console.log('🔵 Fetching recommendations with GET...');
  const response = await axios.get(
    `${API_BASE}/results/`,
    getAuthHeaders()
  );
  return response.data;
};