import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AlertMessage from '../components/common/AlertMessage';
import CategoryFilter from '../components/threads/CategoryFilter';
import ThreadList from '../components/threads/ThreadList';
import { setActiveCategory } from '../state/threadsSlice';
import { voteThread } from '../state/thunks';

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authUser = useSelector((state) => state.auth.user);
  const threads = useSelector((state) => state.threads.items);
  const activeCategory = useSelector((state) => state.threads.activeCategory);
  const threadsError = useSelector((state) => state.threads.error);
  const users = useSelector((state) => state.users.items);

  const usersById = useMemo(
    () => users.reduce((accumulator, user) => {
      accumulator[user.id] = user;
      return accumulator;
    }, {}),
    [users],
  );

  const categories = useMemo(() => {
    const categorySet = new Set(threads.map((thread) => thread.category));

    return [...categorySet].sort((categoryA, categoryB) => categoryA.localeCompare(categoryB));
  }, [threads]);

  const filteredThreads = useMemo(() => {
    if (activeCategory === 'all') {
      return threads;
    }

    return threads.filter((thread) => thread.category === activeCategory);
  }, [threads, activeCategory]);

  const onFilterChange = (category) => {
    dispatch(setActiveCategory(category));
  };

  const onVoteThread = (threadId, voteType) => {
    if (!authUser) {
      navigate('/login');
      return;
    }

    dispatch(voteThread({ threadId, voteType }));
  };

  return (
    <section className="page-stack">
      <div className="hero panel">
        <h1>Aplikasi Forum Diskusi</h1>
        <p>
          Bertukar ide, berbagi insight, dan membangun diskusi berkualitas dalam
          komunitas.
        </p>
      </div>

      <AlertMessage message={threadsError} tone="error" />

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onChange={onFilterChange}
      />

      {threadsError && filteredThreads.length === 0 ? (
        <p className="panel">Gagal memuat thread dari server.</p>
      ) : (
        <ThreadList
          threads={filteredThreads}
          users={usersById}
          currentUserId={authUser ? authUser.id : null}
          onVote={onVoteThread}
        />
      )}
    </section>
  );
}

export default HomePage;
