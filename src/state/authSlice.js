import { createSlice } from '@reduxjs/toolkit';
import { clearAccessToken, getAccessToken } from '../api/forumApi';
import { loginUser, preloadAuth, registerUser } from './thunks';

const initialState = {
  token: getAccessToken(),
  user: null,
  error: null,
  registerSuccess: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      state.registerSuccess = false;
      clearAccessToken();
    },
    clearAuthFeedback(state) {
      state.error = null;
      state.registerSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(preloadAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(preloadAuth.rejected, (state, action) => {
        state.token = null;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.error = null;
        state.registerSuccess = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.error = null;
        state.registerSuccess = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload;
        state.registerSuccess = false;
      })
      .addCase(loginUser.pending, (state) => {
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.token = null;
        state.user = null;
        state.error = action.payload;
      });
  },
});

const { logout, clearAuthFeedback } = authSlice.actions;

export { logout, clearAuthFeedback };
export default authSlice.reducer;
