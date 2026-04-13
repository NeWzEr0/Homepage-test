import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Route, Routes } from 'react-router-dom';
import LoadingIndicator from './components/common/LoadingIndicator';
import { logout } from './state/authSlice';
import { fetchThreadsAndUsers, preloadAuth } from './state/thunks';
import HomePage from './pages/HomePage';
import LeaderboardPage from './pages/LeaderboardPage';
import LoginPage from './pages/LoginPage';
import NewThreadPage from './pages/NewThreadPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import ThreadDetailPage from './pages/ThreadDetailPage';

const navClassName = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

function App() {
  const dispatch = useDispatch();
  const authUser = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(preloadAuth());
    dispatch(fetchThreadsAndUsers());
  }, [dispatch]);

  const onLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="app-shell">
      <LoadingIndicator />

      <header className="main-header">
        <div className="brand-block">
          <h1>Aplikasi Forum Diskusi</h1>
        </div>

        <nav className="main-nav">
          <NavLink to="/" className={navClassName} end>
            Threads
          </NavLink>
          <NavLink to="/leaderboards" className={navClassName}>
            Leaderboard
          </NavLink>
          {authUser ? (
            <>
              <NavLink to="/new" className={navClassName}>
                Buat Thread
              </NavLink>
              <button type="button" className="btn-ghost" onClick={onLogout}>
                Logout (
                {authUser.name}
                )
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navClassName}>
                Login
              </NavLink>
              <NavLink to="/register" className={navClassName}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/new" element={<NewThreadPage />} />
          <Route path="/threads/:threadId" element={<ThreadDetailPage />} />
          <Route path="/leaderboards" element={<LeaderboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
