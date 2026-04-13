/**
 * Skenario Pengujian Thunk Function
 *
 * - fetchThreadsAndUsers harus berhasil mengambil users dan threads dari API.
 * - fetchThreadsAndUsers harus mengembalikan rejected action ketika API gagal.
 * - loginUser harus menyimpan token dan profil user ketika login berhasil.
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../authSlice';
import usersReducer from '../usersSlice';
import threadsReducer from '../threadsSlice';
import threadDetailReducer from '../threadDetailSlice';
import leaderboardsReducer from '../leaderboardsSlice';
import loadingReducer from '../loadingSlice';
import { fetchThreadsAndUsers, loginUser } from '../thunks';
import {
  getUsers,
  getThreads,
  login,
  getOwnProfile,
  putAccessToken,
} from '../../api/forumApi';

jest.mock('../../api/forumApi', () => ({
  clearAccessToken: jest.fn(),
  createComment: jest.fn(),
  createThread: jest.fn(),
  downVoteComment: jest.fn(),
  downVoteThread: jest.fn(),
  getLeaderboards: jest.fn(),
  getOwnProfile: jest.fn(),
  getThreads: jest.fn(),
  getUsers: jest.fn(),
  getAccessToken: jest.fn(() => null),
  login: jest.fn(),
  neutralVoteComment: jest.fn(),
  neutralVoteThread: jest.fn(),
  putAccessToken: jest.fn(),
  register: jest.fn(),
  upVoteComment: jest.fn(),
  upVoteThread: jest.fn(),
  getThreadDetail: jest.fn(),
}));

const makeStore = () => configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    threads: threadsReducer,
    threadDetail: threadDetailReducer,
    leaderboards: leaderboardsReducer,
    loading: loadingReducer,
  },
});

describe('thunks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should fulfill fetchThreadsAndUsers when API succeeds', async () => {
    getUsers.mockResolvedValue([
      { id: 'user-1', name: 'User One', avatar: 'https://avatar-1' },
    ]);
    getThreads.mockResolvedValue([
      {
        id: 'thread-1',
        title: 'Thread One',
        body: 'Body One',
        category: 'General',
        createdAt: '2024-01-01T00:00:00.000Z',
        ownerId: 'user-1',
        upVotesBy: [],
        downVotesBy: [],
        totalComments: 0,
      },
    ]);

    const store = makeStore();
    const action = await store.dispatch(fetchThreadsAndUsers());

    expect(action.type).toBe('app/fetchThreadsAndUsers/fulfilled');
    expect(store.getState().users.items).toHaveLength(1);
    expect(store.getState().threads.items).toHaveLength(1);
  });

  test('should reject fetchThreadsAndUsers when API fails', async () => {
    getUsers.mockRejectedValue(new Error('Gagal mengambil users'));

    const store = makeStore();
    const action = await store.dispatch(fetchThreadsAndUsers());

    expect(action.type).toBe('app/fetchThreadsAndUsers/rejected');
    expect(action.payload).toBe('Gagal mengambil users');
    expect(store.getState().threads.error).toBe('Gagal mengambil users');
  });

  test('should fulfill loginUser and store token/profile', async () => {
    login.mockResolvedValue('token-abc');
    getOwnProfile.mockResolvedValue({
      id: 'user-1',
      name: 'Login User',
      email: 'login@mail.com',
      avatar: 'https://avatar-login',
    });

    const store = makeStore();
    const action = await store.dispatch(
      loginUser({ email: 'login@mail.com', password: 'secret12' }),
    );

    expect(action.type).toBe('auth/loginUser/fulfilled');
    expect(putAccessToken).toHaveBeenCalledWith('token-abc');
    expect(store.getState().auth.user.name).toBe('Login User');
  });
});
