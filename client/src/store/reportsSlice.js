import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const makeThunk = (type, fn) =>
  createAsyncThunk(type, async (arg, { getState, rejectWithValue }) => {
    try {
      return await fn(arg, getState().auth.token);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  });

// Get all reports
export const fetchReports = makeThunk('reports/fetchAll', async (q = {}) => {
  const params = new URLSearchParams(
    Object.entries(q).filter(([, v]) => v)
  );

  const response = await axios.get(`${API}/api/reports?${params}`);
  return response.data;
});

// Get my reports
export const fetchMyReports = makeThunk('reports/fetchMine', async (_, token) => {
  const response = await axios.get(`${API}/api/reports/mine`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
});

// Get one report
export const fetchReport = makeThunk('reports/fetchOne', async (id) => {
  const response = await axios.get(`${API}/api/reports/${id}`);
  return response.data;
});

// Create report
export const createReport = makeThunk('reports/create', async (data, token) => {
  const response = await axios.post(`${API}/api/reports`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
});

// Update report
export const updateReport = makeThunk('reports/update', async ({ id, data }, token) => {
  const response = await axios.put(`${API}/api/reports/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
});

// Delete report
export const deleteReport = makeThunk('reports/delete', async (id, token) => {
  const response = await axios.delete(`${API}/api/reports/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
});

const initialState = {
  items: [],
  mine: [],
  current: null,
  status: 'idle',
  error: null,
  fieldErrors: {},
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,

  reducers: {
    clearCurrent(state) {
      state.current = null;
    },

    clearReportError(state) {
      state.error = null;
      state.fieldErrors = {};
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchReports.fulfilled, (state, { payload }) => {
        state.items = payload;
      })

      .addCase(fetchMyReports.fulfilled, (state, { payload }) => {
        state.mine = payload;
      })

      .addCase(fetchReport.fulfilled, (state, { payload }) => {
        state.current = payload;
      })

      .addCase(createReport.fulfilled, (state, { payload }) => {
        state.mine.unshift(payload);
      })

      .addCase(updateReport.fulfilled, (state, { payload }) => {
        state.mine = state.mine.map((r) =>
          r._id === payload._id ? payload : r
        );

        state.current = payload;
      })

      .addCase(deleteReport.fulfilled, (state, { payload }) => {
        state.mine = state.mine.filter((r) => r._id !== payload.id);
        state.items = state.items.filter((r) => r._id !== payload.id);
      })

      .addMatcher(
        (a) => a.type.startsWith('reports/') && a.type.endsWith('/pending'),
        (state) => {
          state.status = 'loading';
          state.error = null;
          state.fieldErrors = {};
        }
      )

      .addMatcher(
        (a) => a.type.startsWith('reports/') && a.type.endsWith('/fulfilled'),
        (state) => {
          state.status = 'idle';
        }
      )

      .addMatcher(
        (a) => a.type.startsWith('reports/') && a.type.endsWith('/rejected'),
        (state, { payload }) => {
          state.status = 'failed';
          state.error = payload?.message || 'Something went wrong. Please try again.';
          state.fieldErrors = payload?.errors || {};
        }
      );
  },
});

export const { clearCurrent, clearReportError } = reportsSlice.actions;
export default reportsSlice.reducer;