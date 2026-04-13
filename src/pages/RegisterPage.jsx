import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import AlertMessage from '../components/common/AlertMessage';
import { clearAuthFeedback } from '../state/authSlice';
import { registerUser } from '../state/thunks';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authUser = useSelector((state) => state.auth.user);
  const errorMessage = useSelector((state) => state.auth.error);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => () => {
    dispatch(clearAuthFeedback());
  }, [dispatch]);

  if (authUser) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (payload) => {
    try {
      await dispatch(registerUser(payload)).unwrap();
      setSuccessMessage('Registrasi berhasil, silakan login untuk melanjutkan.');

      setTimeout(() => {
        navigate('/login');
      }, 900);
    } catch {
      setSuccessMessage('');
    }
  };

  return (
    <section className="single-column-page">
      <h2>Daftar Akun Baru</h2>
      <AlertMessage message={successMessage} tone="success" />
      <AlertMessage message={errorMessage} tone="error" />
      <RegisterForm onSubmit={onSubmit} />
      <p className="auth-helper">
        Sudah punya akun?
        {' '}
        <Link to="/login">Masuk di sini</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
