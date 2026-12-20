// Small fetch wrapper. Throws the server's JSON error ({ message, errors }) on failure.
import axios from 'axios';
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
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
