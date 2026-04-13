import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function ThreadForm({ onSubmit, disabled }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      category: '',
      body: '',
    },
  });

  return (
    <form className="panel form" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="title">Judul Thread</label>
      <input
        id="title"
        {...register('title', { required: true })}
      />
      {errors.title ? <small>Judul thread wajib diisi.</small> : null}

      <label htmlFor="category">Kategori</label>
      <input
        id="category"
        {...register('category', { required: true })}
      />
      {errors.category ? <small>Kategori wajib diisi.</small> : null}

      <label htmlFor="body">Isi Thread</label>
      <textarea
        id="body"
        rows={8}
        {...register('body', { required: true })}
      />
      {errors.body ? <small>Isi thread wajib diisi.</small> : null}

      <button type="submit" className="btn-primary" disabled={disabled}>
        Buat Thread
      </button>
    </form>
  );
}

ThreadForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

ThreadForm.defaultProps = {
  disabled: false,
};

export default ThreadForm;
