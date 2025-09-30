import axios from 'axios';

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
});

// ** REQUEST INTERCEPTOR **
// This function will run BEFORE every single request is sent by this api instance.
api.interceptors.request.use(
  (config) => {
    // Get the token from localStorage on every request
    const token = localStorage.getItem('jwt_token');
    if (token) {
      // If the token exists, add it to the Authorization header
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// ** RESPONSE INTERCEPTOR ** (Handles expired tokens)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && [401, 403].includes(error.response.status)) {
      console.error("Authentication error. Logging out.");
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('user_email');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;