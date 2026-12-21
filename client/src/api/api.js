
import axios from 'axios';

// Backend server URL
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function api(path, { method = 'GET', body, token } = {}) {
  try {
    const response = await axios({
      url: `${API}/api${path}`,
      method: method,
      data: body,
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
}
