import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function CommentForm({ onSubmit, disabled }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      content: '',
    },
  });

  const onFormSubmit = (formData) => {
    onSubmit(formData.content.trim());
    reset();
  };

  return (
    <form className="panel form comment-form" onSubmit={handleSubmit(onFormSubmit)}>
      <label htmlFor="content">Tulis Komentar</label>
      <textarea
        id="content"
        rows={4}
        {...register('content', {
          required: true,
          validate: (value) => value.trim().length > 0,
        })}
      />
      {errors.content ? <small>Komentar tidak boleh kosong.</small> : null}

      <button type="submit" className="btn-primary" disabled={disabled}>
        Kirim Komentar
      </button>
    </form>
  );
}

CommentForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

CommentForm.defaultProps = {
  disabled: false,
};

export default CommentForm;
