require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
jest.mock('@store/slices/authSlice', () => {
  const actual = jest.requireActual('@store/slices/authSlice');
  return {
    ...actual,
    loginUser: jest.fn((sub) => () => Promise.resolve({ type: 'auth/loginUser', payload: sub })),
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
jest.mock('@components/common/atoms/Button', () => {
  const React = require('react');
  const { TouchableOpacity, Text } = require('react-native');
  return function Button({ title, onPress, loading }) {
    return (
      <TouchableOpacity onPress={onPress} testID="login-button">
        <Text>{loading ? 'Loading...' : title}</Text>
      </TouchableOpacity>
    );
  };
});
jest.mock('@components/common/atoms/Input', () => {
  const React = require('react');
  const { TextInput, Text, View } = require('react-native');
  return function Input({ label, value, onChangeText, placeholder }) {
    return (
      <View>
        <Text>{label}</Text>
        <TextInput
          testID="sub-input"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
        />
      </View>
    );
  };
});
jest.mock('@components/common/atoms/Snackbar', () => ({ showError: jest.fn() }));
jest.mock('@components/molecules/ThemeToggle', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="theme-toggle" />;
});
jest.mock('@components/common/svg/SVGLogo', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="svg-logo" />;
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
const LoginScreen = require('@screens/LoginScreen').default;
const authReducer = require('@store/slices/authSlice').default;

const createStore = (authState = {}) =>
  configureStore({
    reducer: { auth: authReducer },
    preloadedState: { auth: authState },
  });

const renderWithStore = (state = {}) => {
  const store = createStore(state);
  return render(
    <Provider store={store}>
      <LoginScreen />
    </Provider>
  );
};

describe('LoginScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza título Welcome Back', () => {
    const { getByText } = renderWithStore();
    expect(getByText('Welcome Back')).toBeTruthy();
  });

  it('renderiza input Sub y botón Log In', () => {
    const { getByTestId, getByText } = renderWithStore();
    expect(getByTestId('sub-input')).toBeTruthy();
    expect(getByText('Log In')).toBeTruthy();
  });

  it('tiene valor inicial "ToolboxMobileTest" en el input', () => {
    const { getByDisplayValue } = renderWithStore();
    expect(getByDisplayValue('ToolboxMobileTest')).toBeTruthy();
  });

  it('dispara loginUser al presionar Log In con sub no vacío', () => {
    const { loginUser } = require('@store/slices/authSlice');
    const { getByTestId } = renderWithStore();
    fireEvent.press(getByTestId('login-button'));
    expect(loginUser).toHaveBeenCalledWith('ToolboxMobileTest');
  });

  it('muestra loading cuando status es loading', () => {
    const loadingState = {
      token: null,
      type: null,
      status: 'loading',
      error: null,
      isAuthenticated: false,
      isSplash: false,
    };
    const { getByText } = renderWithStore(loadingState);
    expect(getByText('Loading...')).toBeTruthy();
  });
});
