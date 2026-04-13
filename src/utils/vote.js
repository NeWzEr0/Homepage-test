const getUserVoteType = (item, userId) => {
  if (!userId || !item) {
    return 'neutral';
  }

  if (item.upVotesBy.includes(userId)) {
    return 'up';
  }

  if (item.downVotesBy.includes(userId)) {
    return 'down';
  }

  return 'neutral';
};

const getVoteScore = (item) => item.upVotesBy.length - item.downVotesBy.length;

const toggleVoteType = (currentVote, targetVote) => (currentVote === targetVote ? 'neutral' : targetVote);

export { getUserVoteType, getVoteScore, toggleVoteType };
