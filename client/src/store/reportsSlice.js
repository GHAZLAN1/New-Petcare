import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api/api';

// Helper: builds an async thunk that attaches the auth token and normalises errors
const makeThunk = (type, fn) =>
  createAsyncThunk(type, async (arg, { getState, rejectWithValue }) => {
    try { return await fn(arg, getState().auth.token); }
    catch (e) { return rejectWithValue(e); }
  });

export const fetchReports = makeThunk('reports/fetchAll', (q = {}) => {
  const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v));
  return api(`/reports?${params}`);
});
export const fetchMyReports = makeThunk('reports/fetchMine', (_, token) => api('/reports/mine', { token }));
export const fetchReport = makeThunk('reports/fetchOne', (id) => api(`/reports/${id}`));
export const createReport = makeThunk('reports/create', (data, token) => api('/reports', { method: 'POST', body: data, token }));
export const updateReport = makeThunk('reports/update', ({ id, data }, token) => api(`/reports/${id}`, { method: 'PUT', body: data, token }));
export const deleteReport = makeThunk('reports/delete', (id, token) => api(`/reports/${id}`, { method: 'DELETE', token }));

const initialState = {
  items: [],        // all reports (Lost & Found page)
  mine: [],         // current user's reports
  current: null,    // report being edited
  status: 'idle',   // idle | loading | failed
  error: null,
  fieldErrors: {},
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    clearCurrent(state) { state.current = null; },
    clearReportError(state) { state.error = null; state.fieldErrors = {}; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReports.fulfilled, (state, { payload }) => { state.items = payload; })
      .addCase(fetchMyReports.fulfilled, (state, { payload }) => { state.mine = payload; })
      .addCase(fetchReport.fulfilled, (state, { payload }) => { state.current = payload; })
      .addCase(createReport.fulfilled, (state, { payload }) => { state.mine.unshift(payload); })
      .addCase(updateReport.fulfilled, (state, { payload }) => {
        state.mine = state.mine.map((r) => (r._id === payload._id ? payload : r));
        state.current = payload;
      })
      .addCase(deleteReport.fulfilled, (state, { payload }) => {
        state.mine = state.mine.filter((r) => r._id !== payload.id);
        state.items = state.items.filter((r) => r._id !== payload.id);
      })
      // Shared loading / error handling for every reports/* thunk
      .addMatcher((a) => a.type.startsWith('reports/') && a.type.endsWith('/pending'), (state) => {
        state.status = 'loading'; state.error = null; state.fieldErrors = {};
      })
      .addMatcher((a) => a.type.startsWith('reports/') && a.type.endsWith('/fulfilled'), (state) => {
        state.status = 'idle';
      })
      .addMatcher((a) => a.type.startsWith('reports/') && a.type.endsWith('/rejected'), (state, { payload }) => {
        state.status = 'failed';
        state.error = payload?.message || 'Something went wrong. Please try again.';
        state.fieldErrors = payload?.errors || {};
      });
  },
});

export const { clearCurrent, clearReportError } = reportsSlice.actions;
export default reportsSlice.reducer;
