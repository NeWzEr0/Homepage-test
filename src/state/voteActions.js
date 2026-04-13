import { createAction } from '@reduxjs/toolkit';

const applyThreadVoteOptimistic = createAction('votes/applyThreadVoteOptimistic');
const restoreThreadVote = createAction('votes/restoreThreadVote');
const applyCommentVoteOptimistic = createAction('votes/applyCommentVoteOptimistic');
const restoreCommentVote = createAction('votes/restoreCommentVote');

export {
  applyThreadVoteOptimistic,
  restoreThreadVote,
  applyCommentVoteOptimistic,
  restoreCommentVote,
};
