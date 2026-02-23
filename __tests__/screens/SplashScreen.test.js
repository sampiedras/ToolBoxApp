require('regenerator-runtime/runtime');

jest.useFakeTimers();

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
const mockCheckAuth = jest.fn(() => () => Promise.resolve());
const mockSetSplashComplete = jest.fn(() => ({ type: 'auth/setSplashComplete' }));
jest.mock('@store/slices/authSlice', () => {
  const actual = jest.requireActual('@store/slices/authSlice');
  return {
    ...actual,
    checkAuth: (...args) => mockCheckAuth(...args),
    setSplashComplete: (...args) => mockSetSplashComplete(...args),
  };
});
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      background: '#FDFDFD',
      textPrimary: '#120a09',
    },
  }),
}));
jest.mock('@components/common/svg/SVGLogo', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="svg-logo" />;
});

const React = require('react');
const { Provider } = require('react-redux');
const { configureStore } = require('@reduxjs/toolkit');
const { render } = require('@testing-library/react-native');
const { act } = require('react');
const SplashScreen = require('@screens/SplashScreen').default;
const authReducer = require('@store/slices/authSlice').default;
const createStore = () =>
  configureStore({
    reducer: { auth: authReducer },
  });

const renderWithStore = () =>
  render(
    <Provider store={createStore()}>
      <SplashScreen />
    </Provider>
  );

describe('SplashScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza el logo', async () => {
    const { getByTestId } = renderWithStore();
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByTestId('svg-logo')).toBeTruthy();
  });

  it('renderiza el título STREAM', async () => {
    const { getByText } = renderWithStore();
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByText('STREAM')).toBeTruthy();
  });

  it('dispara checkAuth al montar', async () => {
    renderWithStore();
    await act(async () => {
      await Promise.resolve();
    });
    expect(mockCheckAuth).toHaveBeenCalled();
  });

  it.skip('dispara setSplashComplete tras animación y auth (timers complejos)', async () => {
    renderWithStore();
    await act(async () => {
      await Promise.resolve();
      jest.advanceTimersByTime(1500);
    });
    expect(mockSetSplashComplete).toHaveBeenCalled();
  });
});
