import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function RegisterForm({ onSubmit, disabled }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  return (
    <form className="panel form" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="name">Nama</label>
      <input
        id="name"
        type="text"
        {...register('name', { required: true })}
      />
      {errors.name ? <small>Nama wajib diisi.</small> : null}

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
        Daftar
      </button>
    </form>
  );
}

RegisterForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

RegisterForm.defaultProps = {
  disabled: false,
};

export default RegisterForm;
