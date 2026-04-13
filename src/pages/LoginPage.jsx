import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import AlertMessage from '../components/common/AlertMessage';
import { clearAuthFeedback } from '../state/authSlice';
import { loginUser } from '../state/thunks';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authUser = useSelector((state) => state.auth.user);
  const errorMessage = useSelector((state) => state.auth.error);

  useEffect(() => () => {
    dispatch(clearAuthFeedback());
  }, [dispatch]);

  if (authUser) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (payload) => {
    try {
      await dispatch(loginUser(payload)).unwrap();
      navigate('/');
    } catch {
      // Error ditangani pada state auth untuk ditampilkan di UI.
    }
  };

  return (
    <section className="single-column-page">
      <h2>Masuk Akun</h2>
      <AlertMessage message={errorMessage} tone="error" />
      <LoginForm onSubmit={onSubmit} />
      <p className="auth-helper">
        Belum punya akun?
        {' '}
        <Link to="/register">Daftar sekarang</Link>
      </p>
    </section>
  );
}

export default LoginPage;
