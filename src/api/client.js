import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/apps';

// Normalize base URL to ensure it ends without trailing slash and includes /apps
const baseURL = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;

const client = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  getProfile: () => client.get('/profile/'),
  getResume: () => client.get('/download-resume/', { responseType: 'blob' }),
  getSkills: () => client.get('/skills/'),
  getExperience: () => client.get('/experience/'),
  getCertifications: () => client.get('/certification/'),
  getProjects: () => client.get('/projects/'),
  getProject: (id) => client.get(`/project/${id}`),
  
  homeChatbot: (payload) => client.post('/homechatbot/', payload),
  projectChatbot: (payload) => client.post('/projectchatbot/', payload),
  submitContact: (payload) => client.post('/contact/', payload)
};

export default client;
