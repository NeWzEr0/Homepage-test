import { createSlice } from '@reduxjs/toolkit';
import { fetchThreadsAndUsers } from './thunks';

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchThreadsAndUsers.fulfilled, (state, action) => {
      state.items = action.payload.users;
    });
  },
});

export default usersSlice.reducer;
