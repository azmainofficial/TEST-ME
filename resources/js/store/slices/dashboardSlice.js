// store/slices/dashboardSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Initial state (replace with API data)
const initialState = {
  stats: {
    users: 1200,
    revenue: '$45,000',
    growth: '15%',
  },
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateStats(state, action) {
      state.stats = action.payload;
    },
  },
});

export const { updateStats } = dashboardSlice.actions;
export default dashboardSlice.reducer;