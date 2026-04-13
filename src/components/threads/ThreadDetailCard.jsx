import PropTypes from 'prop-types';
import formatDate from '../../utils/date';
import { sanitizeHtml } from '../../utils/html';
import { getUserVoteType, getVoteScore, toggleVoteType } from '../../utils/vote';
import VoteButtons from '../common/VoteButtons';

function ThreadDetailCard({ thread, currentUserId, onVote }) {
  const currentVote = getUserVoteType(thread, currentUserId);

  return (
    <article className="panel thread-detail-card">
      <header className="thread-detail-header">
        <div>
          <span className="category-tag">
            #
            {thread.category}
          </span>
          <h2>{thread.title}</h2>
          <p className="thread-meta">
            Dibuat
            {formatDate(thread.createdAt)}
          </p>
        </div>

        <VoteButtons
          score={getVoteScore(thread)}
          currentVote={currentVote}
          onUpVote={() => onVote(toggleVoteType(currentVote, 'up'))}
          onDownVote={() => onVote(toggleVoteType(currentVote, 'down'))}
        />
      </header>

      <div
        className="thread-body"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(thread.body) }}
      />

      <footer className="author-mini">
        <img src={thread.owner.avatar} alt={thread.owner.name} className="avatar" />
        <span>{thread.owner.name}</span>
      </footer>
    </article>
  );
}

ThreadDetailCard.propTypes = {
  thread: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    owner: PropTypes.shape({
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  currentUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

ThreadDetailCard.defaultProps = {
  currentUserId: null,
};

export default ThreadDetailCard;
