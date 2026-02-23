require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('@services/authService', () => ({ login: jest.fn() }));

const authReducer = require('@store/slices/authSlice').default;
const {
  setSplashComplete,
  clearError,
  loginUser,
  logoutUser,
  checkAuth,
} = require('@store/slices/authSlice');

const initialState = {
  token: null,
  type: null,
  status: 'idle',
  error: null,
  isAuthenticated: false,
  isSplash: true,
};

describe('authSlice', () => {
  it('tiene estado inicial correcto', () => {
    const state = authReducer(undefined, { type: 'unknown' });
    expect(state).toEqual(initialState);
  });

  it('setSplashComplete pone isSplash en false', () => {
    const state = authReducer(initialState, setSplashComplete());
    expect(state.isSplash).toBe(false);
  });

  it('clearError limpia error', () => {
    const withError = Object.assign({}, initialState, { error: 'Algo falló' });
    const state = authReducer(withError, clearError());
    expect(state.error).toBe(null);
  });

  it('loginUser.fulfilled actualiza token y autenticación', () => {
    const state = authReducer(
      Object.assign({}, initialState, { status: 'loading' }),
      loginUser.fulfilled({ token: 'abc', type: 'Bearer' })
    );
    expect(state.token).toBe('abc');
    expect(state.type).toBe('Bearer');
    expect(state.isAuthenticated).toBe(true);
    expect(state.status).toBe('succeeded');
    expect(state.error).toBe(null);
  });

  it('loginUser.rejected guarda error y desautentica', () => {
    const state = authReducer(
      Object.assign({}, initialState, { status: 'loading' }),
      loginUser.rejected(null, '', null, 'Credenciales inválidas')
    );
    expect(state.error).toBe('Credenciales inválidas');
    expect(state.isAuthenticated).toBe(false);
    expect(state.status).toBe('failed');
  });

  it('logoutUser.fulfilled resetea auth', () => {
    const loggedIn = Object.assign({}, initialState, {
      token: 'x',
      type: 'Bearer',
      isAuthenticated: true,
    });
    const state = authReducer(loggedIn, logoutUser.fulfilled());
    expect(state.token).toBe(null);
    expect(state.type).toBe(null);
    expect(state.isAuthenticated).toBe(false);
    expect(state.error).toBe(null);
  });

  it('checkAuth.fulfilled marca autenticado', () => {
    const state = authReducer(
      initialState,
      checkAuth.fulfilled({ token: 't', type: 'Bearer' })
    );
    expect(state.token).toBe('t');
    expect(state.isAuthenticated).toBe(true);
  });

  it('checkAuth.rejected desautentica', () => {
    const loggedIn = Object.assign({}, initialState, { isAuthenticated: true, token: 'x' });
    const state = authReducer(loggedIn, checkAuth.rejected());
    expect(state.isAuthenticated).toBe(false);
  });
});
