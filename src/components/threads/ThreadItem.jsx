import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import formatDate from '../../utils/date';
import { stripHtml, truncateText } from '../../utils/html';
import { getUserVoteType, getVoteScore, toggleVoteType } from '../../utils/vote';
import VoteButtons from '../common/VoteButtons';

function ThreadItem({
  thread, owner, currentUserId, onVote,
}) {
  const currentVote = getUserVoteType(thread, currentUserId);
  const score = getVoteScore(thread);
  const ownerName = owner ? owner.name : 'Pengguna';
  const ownerAvatar = owner ? owner.avatar : null;

  const onUpVote = () => {
    onVote(thread.id, toggleVoteType(currentVote, 'up'));
  };

  const onDownVote = () => {
    onVote(thread.id, toggleVoteType(currentVote, 'down'));
  };

  return (
    <article className="panel thread-item">
      <header className="thread-item-header">
        <span className="category-tag">
          #
          {thread.category}
        </span>
        <p className="thread-meta">
          Dibuat
          {formatDate(thread.createdAt)}
        </p>
      </header>

      <h3>
        <Link to={`/threads/${thread.id}`}>{thread.title}</Link>
      </h3>

      <p className="thread-preview">{truncateText(stripHtml(thread.body), 170)}</p>

      <footer className="thread-item-footer">
        <div className="author-mini">
          {ownerAvatar ? (
            <img src={ownerAvatar} alt={ownerName} className="avatar" />
          ) : (
            <span className="avatar-fallback">{ownerName[0]}</span>
          )}
          <span>{ownerName}</span>
        </div>

        <div className="thread-actions">
          <p className="comment-count">
            {thread.totalComments}
            {' '}
            komentar
          </p>
          <VoteButtons
            score={score}
            currentVote={currentVote}
            onUpVote={onUpVote}
            onDownVote={onDownVote}
          />
        </div>
      </footer>
    </article>
  );
}

ThreadItem.propTypes = {
  thread: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    totalComments: PropTypes.number.isRequired,
    upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  owner: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string,
  }),
  currentUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

ThreadItem.defaultProps = {
  owner: null,
  currentUserId: null,
};

export default ThreadItem;
