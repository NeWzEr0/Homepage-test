/**
 * Skenario Pengujian Auth Reducer
 *
 * - logout harus menghapus data autentikasi dari state.
 * - clearAuthFeedback harus menghapus pesan error dan status register.
 */

import authReducer, { clearAuthFeedback, logout } from '../authSlice';

describe('authReducer', () => {
  test('should handle logout action', () => {
    const initialState = {
      token: 'token-abc',
      user: { id: 'user-1', name: 'User One' },
      error: 'Terjadi error',
      registerSuccess: true,
    };

    const nextState = authReducer(initialState, logout());

    expect(nextState.token).toBeNull();
    expect(nextState.user).toBeNull();
    expect(nextState.error).toBeNull();
    expect(nextState.registerSuccess).toBe(false);
  });

  test('should clear auth feedback state', () => {
    const initialState = {
      token: null,
      user: null,
      error: 'Email sudah dipakai',
      registerSuccess: true,
    };

    const nextState = authReducer(initialState, clearAuthFeedback());

    expect(nextState.error).toBeNull();
    expect(nextState.registerSuccess).toBe(false);
  });
});
