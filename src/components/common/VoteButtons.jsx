import PropTypes from 'prop-types';

function VoteButtons({
  score,
  currentVote,
  onUpVote,
  onDownVote,
  disabled,
}) {
  return (
    <div className="vote-buttons">
      <button
        type="button"
        className={`vote-btn ${currentVote === 'up' ? 'active-up' : ''}`}
        onClick={onUpVote}
        disabled={disabled}
      >
        Upvote
      </button>
      <strong className="vote-score">{score}</strong>
      <button
        type="button"
        className={`vote-btn ${currentVote === 'down' ? 'active-down' : ''}`}
        onClick={onDownVote}
        disabled={disabled}
      >
        Downvote
      </button>
    </div>
  );
}

VoteButtons.propTypes = {
  score: PropTypes.number.isRequired,
  currentVote: PropTypes.oneOf(['up', 'down', 'neutral']).isRequired,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

VoteButtons.defaultProps = {
  disabled: false,
};

export default VoteButtons;
