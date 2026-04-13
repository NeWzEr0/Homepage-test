import PropTypes from 'prop-types';
import formatDate from '../../utils/date';
import { sanitizeHtml } from '../../utils/html';
import { getUserVoteType, getVoteScore, toggleVoteType } from '../../utils/vote';
import VoteButtons from '../common/VoteButtons';

function CommentItem({ comment, currentUserId, onVote }) {
  const currentVote = getUserVoteType(comment, currentUserId);

  return (
    <article className="panel comment-item">
      <header className="comment-header">
        <div className="author-mini">
          {comment.owner.avatar ? (
            <img src={comment.owner.avatar} alt={comment.owner.name} className="avatar" />
          ) : (
            <span className="avatar-fallback">{comment.owner.name[0]}</span>
          )}
          <strong>{comment.owner.name}</strong>
        </div>
        <p className="thread-meta">{formatDate(comment.createdAt)}</p>
      </header>

      <div
        className="comment-body"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(comment.content) }}
      />

      <VoteButtons
        score={getVoteScore(comment)}
        currentVote={currentVote}
        onUpVote={() => onVote(comment.id, toggleVoteType(currentVote, 'up'))}
        onDownVote={() => onVote(comment.id, toggleVoteType(currentVote, 'down'))}
      />
    </article>
  );
}

CommentItem.propTypes = {
  comment: PropTypes.shape({
    id: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    owner: PropTypes.shape({
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string,
    }).isRequired,
  }).isRequired,
  currentUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

CommentItem.defaultProps = {
  currentUserId: null,
};

export default CommentItem;
