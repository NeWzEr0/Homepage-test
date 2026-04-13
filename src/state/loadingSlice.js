import { createSlice } from '@reduxjs/toolkit';

const loadingSlice = createSlice({
  name: 'loading',
  initialState: {
    pendingCount: 0,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.pendingCount += 1;
        },
      )
      .addMatcher(
        (action) => action.type.endsWith('/fulfilled') || action.type.endsWith('/rejected'),
        (state) => {
          state.pendingCount = Math.max(0, state.pendingCount - 1);
        },
      );
  },
});

export const selectIsLoading = (state) => state.loading.pendingCount > 0;

export default loadingSlice.reducer;
