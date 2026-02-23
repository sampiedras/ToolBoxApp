require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
const mockLogoutUser = jest.fn(() => ({ type: 'auth/logoutUser' }));
jest.mock('@store/slices/authSlice', () => {
  const actual = jest.requireActual('@store/slices/authSlice');
  return { ...actual, logoutUser: (...args) => mockLogoutUser(...args) };
});
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      background: '#FDFDFD',
      textPrimary: '#120a09',
      textSecondary: '#6b5e5c',
      primary: '#ff4929',
      primaryGlow: 'rgba(255, 73, 41, 0.12)',
    },
  }),
}));
jest.mock('@components/common/atoms/Button', () => {
  const React = require('react');
  const { TouchableOpacity, Text } = require('react-native');
  return function Button({ title, onPress }) {
    return (
      <TouchableOpacity onPress={onPress} testID="logout-button">
        <Text>{title}</Text>
      </TouchableOpacity>
    );
  };
});
jest.mock('@components/molecules/ThemeToggle', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="theme-toggle" />;
});
jest.mock('@components/common/svg/SVGAccount', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="svg-account" />;
});

const React = require('react');
const { Provider } = require('react-redux');
const { configureStore } = require('@reduxjs/toolkit');
const { render, fireEvent } = require('@testing-library/react-native');
const ProfileScreen = require('@screens/ProfileScreen').default;
const authReducer = require('@store/slices/authSlice').default;

const createStore = () =>
  configureStore({
    reducer: { auth: authReducer },
  });

const renderWithStore = () =>
  render(
    <Provider store={createStore()}>
      <ProfileScreen />
    </Provider>
  );

describe('ProfileScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza título Mi perfil', () => {
    const { getByText } = renderWithStore();
    expect(getByText('Mi perfil')).toBeTruthy();
  });

  it('renderiza subtítulo de sesión activa', () => {
    const { getByText } = renderWithStore();
    expect(
      getByText('Tu sesión está activa. Puedes cerrar sesión cuando quieras.')
    ).toBeTruthy();
  });

  it('renderiza botón Cerrar sesión', () => {
    const { getByText } = renderWithStore();
    expect(getByText('Cerrar sesión')).toBeTruthy();
  });

  it('dispara logoutUser al presionar Cerrar sesión', () => {
    const { getByTestId } = renderWithStore();
    fireEvent.press(getByTestId('logout-button'));
    expect(mockLogoutUser).toHaveBeenCalled();
  });
});
