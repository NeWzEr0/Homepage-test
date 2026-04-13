import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function LoginForm({ onSubmit, disabled }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <form className="panel form" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        {...register('email', { required: true })}
      />
      {errors.email ? <small>Email wajib diisi.</small> : null}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        {...register('password', { required: true, minLength: 6 })}
      />
      {errors.password ? <small>Password minimal 6 karakter.</small> : null}

      <button type="submit" className="btn-primary" disabled={disabled}>
        Masuk
      </button>
    </form>
  );
}

LoginForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

LoginForm.defaultProps = {
  disabled: false,
};

export default LoginForm;
