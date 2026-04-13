import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AlertMessage from '../components/common/AlertMessage';
import { fetchLeaderboards } from '../state/thunks';

function LeaderboardPage() {
  const dispatch = useDispatch();
  const leaderboards = useSelector((state) => state.leaderboards.items);
  const errorMessage = useSelector((state) => state.leaderboards.error);

  useEffect(() => {
    dispatch(fetchLeaderboards());
  }, [dispatch]);

  return (
    <section className="single-column-page">
      <h2>Leaderboard Komunitas</h2>
      <AlertMessage message={errorMessage} tone="error" />

      <div className="panel leaderboard">
        {errorMessage && leaderboards.length === 0 ? (
          <p>Gagal memuat leaderboard dari server.</p>
        ) : leaderboards.length === 0 ? (
          <p>Belum ada data leaderboard.</p>
        ) : (
          <ul>
            {leaderboards.map((item, index) => (
              <li key={item.user.id}>
                <div className="leaderboard-user">
                  <span className="leaderboard-rank">
                    #
                    {index + 1}
                  </span>
                  <img src={item.user.avatar} alt={item.user.name} className="avatar" />
                  <span>{item.user.name}</span>
                </div>
                <strong>
                  {item.score}
                  {' '}
                  poin
                </strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default LeaderboardPage;
