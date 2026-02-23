require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('@services/dataService', () => ({ getCarouselsData: jest.fn() }));

const dataReducer = require('@store/slices/dataSlice').default;
const { clearData, fetchCarousels } = require('@store/slices/dataSlice');
const { loginUser, logoutUser } = require('@store/slices/authSlice');

const initialState = {
  carousels: [],
  status: 'idle',
  error: null,
};

describe('dataSlice', () => {
  it('tiene estado inicial correcto', () => {
    const state = dataReducer(undefined, { type: 'unknown' });
    expect(state).toEqual(initialState);
  });

  it('clearData resetea carousels, status y error', () => {
    const withData = {
      carousels: [{ id: '1', title: 'Test' }],
      status: 'succeeded',
      error: 'Error previo',
    };
    const state = dataReducer(withData, clearData());
    expect(state).toEqual(initialState);
  });

  it('fetchCarousels.pending pone status loading y limpia error', () => {
    const withError = { ...initialState, error: 'Error', status: 'failed' };
    const state = dataReducer(withError, fetchCarousels.pending());
    expect(state.status).toBe('loading');
    expect(state.error).toBe(null);
  });

  it('fetchCarousels.fulfilled actualiza carousels y status', () => {
    const payload = [{ id: '1', title: 'Series', items: [] }];
    const state = dataReducer(
      { ...initialState, status: 'loading' },
      fetchCarousels.fulfilled(payload)
    );
    expect(state.carousels).toEqual(payload);
    expect(state.status).toBe('succeeded');
  });

  it('fetchCarousels.rejected guarda error y status failed', () => {
    const state = dataReducer(
      { ...initialState, status: 'loading' },
      fetchCarousels.rejected(null, '', null, 'Error de red')
    );
    expect(state.error).toBe('Error de red');
    expect(state.status).toBe('failed');
  });

  it('loginUser.fulfilled limpia error en data', () => {
    const withError = { ...initialState, error: 'Error previo' };
    const state = dataReducer(withError, loginUser.fulfilled({ token: 'x', type: 'Bearer' }));
    expect(state.error).toBe(null);
  });

  it('logoutUser.fulfilled limpia error en data', () => {
    const withError = { ...initialState, error: 'Error previo' };
    const state = dataReducer(withError, logoutUser.fulfilled());
    expect(state.error).toBe(null);
  });
});
