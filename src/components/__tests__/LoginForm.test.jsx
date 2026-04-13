/**
 * Skenario Pengujian Komponen LoginForm
 *
 * - menampilkan pesan validasi ketika form kosong disubmit.
 * - memanggil callback onSubmit dengan data yang diinput pengguna.
 */

import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import LoginForm from '../auth/LoginForm';

describe('LoginForm component', () => {
  test('should show validation messages when submitted empty', async () => {
    const onSubmit = jest.fn();

    render(<LoginForm onSubmit={onSubmit} />);

    fireEvent.submit(screen.getByRole('button', { name: /Masuk/i }));

    expect(await screen.findByText(/Email wajib diisi/i)).toBeInTheDocument();
    expect(await screen.findByText(/Password minimal 6 karakter/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('should call onSubmit with typed values', async () => {
    const onSubmit = jest.fn();

    render(<LoginForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: 'user@mail.com' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'secret12' },
    });
    fireEvent.submit(screen.getByRole('button', { name: /Masuk/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        {
          email: 'user@mail.com',
          password: 'secret12',
        },
        expect.anything(),
      );
    });
  });
});
