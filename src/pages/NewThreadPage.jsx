import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import AlertMessage from '../components/common/AlertMessage';
import ThreadForm from '../components/threads/ThreadForm';
import { createNewThread } from '../state/thunks';

function NewThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authUser = useSelector((state) => state.auth.user);
  const [errorMessage, setErrorMessage] = useState('');

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  const onSubmit = async (payload) => {
    try {
      const thread = await dispatch(createNewThread(payload)).unwrap();
      navigate(`/threads/${thread.id}`);
    } catch (error) {
      setErrorMessage(error || 'Gagal membuat thread baru');
    }
  };

  return (
    <section className="single-column-page">
      <h2>Buat Thread Baru</h2>
      <AlertMessage message={errorMessage} tone="error" />
      <ThreadForm onSubmit={onSubmit} />
    </section>
  );
}

export default NewThreadPage;
