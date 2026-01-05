import authReducer, { loginSuccess, logout } from '../features/auth/authSlice';

test('should login', () => {
  const state = authReducer({ isLoggedIn: false }, loginSuccess());
  expect(state.isLoggedIn).toBe(true);
});

test('should logout', () => {
  const state = authReducer({ isLoggedIn: true }, logout());
  expect(state.isLoggedIn).toBe(false);
});
