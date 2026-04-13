import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../state/authSlice';
import usersReducer from '../state/usersSlice';
import threadsReducer from '../state/threadsSlice';
import threadDetailReducer from '../state/threadDetailSlice';
import leaderboardsReducer from '../state/leaderboardsSlice';
import loadingReducer from '../state/loadingSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    threads: threadsReducer,
    threadDetail: threadDetailReducer,
    leaderboards: leaderboardsReducer,
    loading: loadingReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      warnAfter: 128,
    },
    immutableCheck: {
      warnAfter: 128,
    },
  }),
});

export default store;
