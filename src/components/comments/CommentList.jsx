import PropTypes from 'prop-types';
import CommentItem from './CommentItem';

function CommentList({ comments, currentUserId, onVote }) {
  if (comments.length === 0) {
    return <p className="panel">Belum ada komentar pada thread ini.</p>;
  }

  return (
    <section className="comment-list">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          currentUserId={currentUserId}
          onVote={onVote}
        />
      ))}
    </section>
  );
}

CommentList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
  })).isRequired,
  currentUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

CommentList.defaultProps = {
  currentUserId: null,
};

export default CommentList;
