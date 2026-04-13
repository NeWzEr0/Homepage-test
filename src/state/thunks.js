import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  clearAccessToken,
  createComment,
  createThread,
  downVoteComment,
  downVoteThread,
  getLeaderboards,
  getOwnProfile,
  getThreads,
  getUsers,
  getAccessToken,
  login,
  neutralVoteComment,
  neutralVoteThread,
  putAccessToken,
  register,
  upVoteComment,
  upVoteThread,
  getThreadDetail,
} from '../api/forumApi';
import {
  applyCommentVoteOptimistic,
  applyThreadVoteOptimistic,
  restoreCommentVote,
  restoreThreadVote,
} from './voteActions';

const getThreadSnapshots = (state, threadId) => {
  const listThread = state.threads.items.find((thread) => thread.id === threadId);
  const detailThread = state.threadDetail.thread && state.threadDetail.thread.id === threadId
    ? state.threadDetail.thread
    : null;

  return {
    listSnapshot: listThread
      ? {
        upVotesBy: [...listThread.upVotesBy],
        downVotesBy: [...listThread.downVotesBy],
      }
      : null,
    detailSnapshot: detailThread
      ? {
        upVotesBy: [...detailThread.upVotesBy],
        downVotesBy: [...detailThread.downVotesBy],
      }
      : null,
  };
};

const fetchThreadsAndUsers = createAsyncThunk(
  'app/fetchThreadsAndUsers',
  async (_, { rejectWithValue }) => {
    try {
      const [users, threads] = await Promise.all([getUsers(), getThreads()]);

      return { users, threads };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { threads } = getState();

      return threads.status !== 'loading';
    },
  },
);

const preloadAuth = createAsyncThunk('auth/preloadAuth', async (_, { rejectWithValue }) => {
  const token = getAccessToken();

  if (!token) {
    return null;
  }

  try {
    const user = await getOwnProfile();

    return user;
  } catch (error) {
    clearAccessToken();
    return rejectWithValue(error.message);
  }
});

const registerUser = createAsyncThunk('auth/registerUser', async (payload, { rejectWithValue }) => {
  try {
    await register(payload);
    return true;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const loginUser = createAsyncThunk('auth/loginUser', async (payload, { rejectWithValue }) => {
  try {
    const accessToken = await login(payload);

    putAccessToken(accessToken);

    const user = await getOwnProfile();

    return { user, accessToken };
  } catch (error) {
    clearAccessToken();
    return rejectWithValue(error.message);
  }
});

const createNewThread = createAsyncThunk(
  'threads/createNewThread',
  async (payload, { rejectWithValue }) => {
    try {
      const thread = await createThread(payload);

      return thread;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const fetchThreadDetail = createAsyncThunk(
  'threadDetail/fetchThreadDetail',
  async (threadId, { rejectWithValue }) => {
    try {
      const detailThread = await getThreadDetail(threadId);

      return detailThread;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const createNewComment = createAsyncThunk(
  'threadDetail/createNewComment',
  async ({ threadId, content }, { rejectWithValue }) => {
    try {
      const comment = await createComment({ threadId, content });

      return { threadId, comment };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const fetchLeaderboards = createAsyncThunk(
  'leaderboards/fetchLeaderboards',
  async (_, { rejectWithValue }) => {
    try {
      const leaderboards = await getLeaderboards();

      return leaderboards;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { leaderboards } = getState();

      return leaderboards.status !== 'loading';
    },
  },
);

const voteThread = createAsyncThunk(
  'votes/voteThread',
  async ({ threadId, voteType }, { dispatch, getState, rejectWithValue }) => {
    const { auth } = getState();

    if (!auth.user) {
      return rejectWithValue('Anda harus login untuk memberikan vote');
    }

    const snapshots = getThreadSnapshots(getState(), threadId);

    dispatch(
      applyThreadVoteOptimistic({
        threadId,
        userId: auth.user.id,
        voteType,
      }),
    );

    try {
      if (voteType === 'up') {
        await upVoteThread(threadId);
      } else if (voteType === 'down') {
        await downVoteThread(threadId);
      } else {
        await neutralVoteThread(threadId);
      }

      return { threadId, voteType };
    } catch (error) {
      dispatch(
        restoreThreadVote({
          threadId,
          listSnapshot: snapshots.listSnapshot,
          detailSnapshot: snapshots.detailSnapshot,
        }),
      );

      return rejectWithValue(error.message);
    }
  },
);

const voteComment = createAsyncThunk(
  'votes/voteComment',
  async ({ threadId, commentId, voteType }, { dispatch, getState, rejectWithValue }) => {
    const { auth, threadDetail } = getState();

    if (!auth.user) {
      return rejectWithValue('Anda harus login untuk memberikan vote');
    }

    const comment = threadDetail.thread
      ? threadDetail.thread.comments.find((item) => item.id === commentId)
      : null;

    if (!comment) {
      return rejectWithValue('Komentar tidak ditemukan');
    }

    dispatch(
      applyCommentVoteOptimistic({
        threadId,
        commentId,
        userId: auth.user.id,
        voteType,
      }),
    );

    try {
      if (voteType === 'up') {
        await upVoteComment(threadId, commentId);
      } else if (voteType === 'down') {
        await downVoteComment(threadId, commentId);
      } else {
        await neutralVoteComment(threadId, commentId);
      }

      return { threadId, commentId, voteType };
    } catch (error) {
      dispatch(
        restoreCommentVote({
          threadId,
          commentId,
          upVotesBy: [...comment.upVotesBy],
          downVotesBy: [...comment.downVotesBy],
        }),
      );

      return rejectWithValue(error.message);
    }
  },
);

export {
  fetchThreadsAndUsers,
  preloadAuth,
  registerUser,
  loginUser,
  createNewThread,
  fetchThreadDetail,
  createNewComment,
  fetchLeaderboards,
  voteThread,
  voteComment,
};
