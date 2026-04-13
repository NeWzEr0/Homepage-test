import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AlertMessage from '../components/common/AlertMessage';
import CommentForm from '../components/comments/CommentForm';
import CommentList from '../components/comments/CommentList';
import ThreadDetailCard from '../components/threads/ThreadDetailCard';
import { clearThreadDetail } from '../state/threadDetailSlice';
import {
  createNewComment, fetchThreadDetail, voteComment, voteThread,
} from '../state/thunks';

function ThreadDetailPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { threadId } = useParams();

  const authUser = useSelector((state) => state.auth.user);
  const thread = useSelector((state) => state.threadDetail.thread);
  const errorMessage = useSelector((state) => state.threadDetail.error);

  useEffect(() => {
    dispatch(fetchThreadDetail(threadId));

    return () => {
      dispatch(clearThreadDetail());
    };
  }, [dispatch, threadId]);

  const onVoteThread = (voteType) => {
    if (!authUser) {
      navigate('/login');
      return;
    }

    dispatch(voteThread({ threadId, voteType }));
  };

  const onCreateComment = (content) => {
    if (!authUser) {
      navigate('/login');
      return;
    }

    dispatch(createNewComment({ threadId, content }));
  };

  const onVoteComment = (commentId, voteType) => {
    if (!authUser) {
      navigate('/login');
      return;
    }

    dispatch(voteComment({ threadId, commentId, voteType }));
  };

  if (!thread) {
    return (
      <section className="single-column-page">
        <p className="panel">Memuat detail thread...</p>
        <AlertMessage message={errorMessage} tone="error" />
      </section>
    );
  }

  return (
    <section className="page-stack">
      <AlertMessage message={errorMessage} tone="error" />

      <ThreadDetailCard
        thread={thread}
        currentUserId={authUser ? authUser.id : null}
        onVote={onVoteThread}
      />

      <div className="comment-headline">
        <h3>
          Komentar (
          {thread.comments.length}
          )
        </h3>
      </div>

      {authUser ? (
        <CommentForm onSubmit={onCreateComment} />
      ) : (
        <p className="panel">
          Ingin ikut berdiskusi?
          {' '}
          <Link to="/login">Login terlebih dahulu</Link>
          .
        </p>
      )}

      <CommentList
        comments={thread.comments}
        currentUserId={authUser ? authUser.id : null}
        onVote={onVoteComment}
      />
    </section>
  );
}

export default ThreadDetailPage;
