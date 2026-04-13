import { createSlice } from '@reduxjs/toolkit';
import { createNewComment, fetchThreadDetail, voteComment } from './thunks';
import {
  applyCommentVoteOptimistic,
  applyThreadVoteOptimistic,
  restoreCommentVote,
  restoreThreadVote,
} from './voteActions';

const applyVote = (entity, userId, voteType) => {
  const nextUpVotes = entity.upVotesBy.filter((id) => id !== userId);
  const nextDownVotes = entity.downVotesBy.filter((id) => id !== userId);

  if (voteType === 'up') {
    nextUpVotes.push(userId);
  }

  if (voteType === 'down') {
    nextDownVotes.push(userId);
  }

  entity.upVotesBy = nextUpVotes;
  entity.downVotesBy = nextDownVotes;
};

const threadDetailSlice = createSlice({
  name: 'threadDetail',
  initialState: {
    thread: null,
    error: null,
  },
  reducers: {
    clearThreadDetail(state) {
      state.thread = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchThreadDetail.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchThreadDetail.fulfilled, (state, action) => {
        state.thread = action.payload;
        state.error = null;
      })
      .addCase(fetchThreadDetail.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(createNewComment.fulfilled, (state, action) => {
        if (!state.thread || state.thread.id !== action.payload.threadId) {
          return;
        }

        state.thread.comments = [...state.thread.comments, action.payload.comment];
      })
      .addCase(createNewComment.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(applyThreadVoteOptimistic, (state, action) => {
        if (!state.thread || state.thread.id !== action.payload.threadId) {
          return;
        }

        applyVote(state.thread, action.payload.userId, action.payload.voteType);
      })
      .addCase(restoreThreadVote, (state, action) => {
        if (!state.thread || state.thread.id !== action.payload.threadId) {
          return;
        }

        if (!action.payload.detailSnapshot) {
          return;
        }

        state.thread.upVotesBy = action.payload.detailSnapshot.upVotesBy;
        state.thread.downVotesBy = action.payload.detailSnapshot.downVotesBy;
      })
      .addCase(applyCommentVoteOptimistic, (state, action) => {
        if (!state.thread || state.thread.id !== action.payload.threadId) {
          return;
        }

        const comment = state.thread.comments.find(
          (item) => item.id === action.payload.commentId,
        );

        if (!comment) {
          return;
        }

        applyVote(comment, action.payload.userId, action.payload.voteType);
      })
      .addCase(restoreCommentVote, (state, action) => {
        if (!state.thread || state.thread.id !== action.payload.threadId) {
          return;
        }

        const comment = state.thread.comments.find(
          (item) => item.id === action.payload.commentId,
        );

        if (!comment) {
          return;
        }

        comment.upVotesBy = action.payload.upVotesBy;
        comment.downVotesBy = action.payload.downVotesBy;
      })
      .addCase(voteComment.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

const { clearThreadDetail } = threadDetailSlice.actions;

export { clearThreadDetail };
export default threadDetailSlice.reducer;
