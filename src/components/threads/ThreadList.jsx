import PropTypes from 'prop-types';
import ThreadItem from './ThreadItem';

function ThreadList({
  threads, users, currentUserId, onVote,
}) {
  if (threads.length === 0) {
    return <p className="panel">Belum ada thread pada kategori ini.</p>;
  }

  return (
    <section className="thread-list">
      {threads.map((thread) => (
        <ThreadItem
          key={thread.id}
          thread={thread}
          owner={users[thread.ownerId]}
          currentUserId={currentUserId}
          onVote={onVote}
        />
      ))}
    </section>
  );
}

ThreadList.propTypes = {
  threads: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    ownerId: PropTypes.string.isRequired,
  })).isRequired,
  users: PropTypes.objectOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      avatar: PropTypes.string,
    }),
  ).isRequired,
  currentUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

ThreadList.defaultProps = {
  currentUserId: null,
};

export default ThreadList;
