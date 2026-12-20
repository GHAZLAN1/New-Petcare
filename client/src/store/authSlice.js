import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const saved = JSON.parse(localStorage.getItem('petcare_auth') || 'null');

export const login = createAsyncThunk('auth/login', async (udata, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API}/api/auth/login`, udata);

    if (response.data.user) return response.data;

    return rejectWithValue(response?.data?.message || 'Invalid Credentials');

  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Cannot reach the server. Please try again.');
  }
});

export const register = createAsyncThunk('auth/register', async (udata, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API}/api/auth/register`, udata);

    if (response.data) return response.data;

    return rejectWithValue(response?.data?.message || 'Error in Registration');

  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Cannot reach the server. Please try again.');
  }
});

const initialState = {
  user: saved?.user || null,
  token: saved?.token || null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    resetStatus: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('petcare_auth');
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.message = action.payload.message;
        state.isSuccess = true;

        localStorage.setItem('petcare_auth', JSON.stringify({
          user: action.payload.user,
          token: action.payload.token
        }));
      })

      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;
        state.isSuccess = true;
      })

      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetStatus, logout } = authSlice.actions;
export default authSlice.reducer;