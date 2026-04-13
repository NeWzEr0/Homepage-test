import { createSlice } from '@reduxjs/toolkit';
import { createNewThread, fetchThreadsAndUsers, voteThread } from './thunks';
import { applyThreadVoteOptimistic, restoreThreadVote } from './voteActions';

const applyVoteToThread = (thread, userId, voteType) => {
  const nextUpVotes = thread.upVotesBy.filter((id) => id !== userId);
  const nextDownVotes = thread.downVotesBy.filter((id) => id !== userId);

  if (voteType === 'up') {
    nextUpVotes.push(userId);
  }

  if (voteType === 'down') {
    nextDownVotes.push(userId);
  }

  thread.upVotesBy = nextUpVotes;
  thread.downVotesBy = nextDownVotes;
};

function sortByLatest(threads) {
  return [...threads].sort((threadA, threadB) => {
    const threadATime = new Date(threadA.createdAt).getTime();
    const threadBTime = new Date(threadB.createdAt).getTime();

    return threadBTime - threadATime;
  });
}

const threadsSlice = createSlice({
  name: 'threads',
  initialState: {
    items: [],
    status: 'idle',
    activeCategory: 'all',
    error: null,
  },
  reducers: {
    setActiveCategory(state, action) {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchThreadsAndUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchThreadsAndUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = sortByLatest(action.payload.threads);
      })
      .addCase(fetchThreadsAndUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(createNewThread.fulfilled, (state, action) => {
        state.items = sortByLatest([action.payload, ...state.items]);
        state.error = null;
      })
      .addCase(createNewThread.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(applyThreadVoteOptimistic, (state, action) => {
        const { threadId, userId, voteType } = action.payload;
        const thread = state.items.find((item) => item.id === threadId);

        if (!thread) {
          return;
        }

        applyVoteToThread(thread, userId, voteType);
      })
      .addCase(restoreThreadVote, (state, action) => {
        const { threadId, listSnapshot } = action.payload;
        const thread = state.items.find((item) => item.id === threadId);

        if (!thread || !listSnapshot) {
          return;
        }

        thread.upVotesBy = listSnapshot.upVotesBy;
        thread.downVotesBy = listSnapshot.downVotesBy;
      })
      .addCase(voteThread.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

const { setActiveCategory } = threadsSlice.actions;

export { setActiveCategory };
export default threadsSlice.reducer;
