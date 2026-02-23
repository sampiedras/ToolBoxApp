require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const React = require('react');
const { View, Text, TouchableOpacity } = require('react-native');
const { render, fireEvent } = require('@testing-library/react-native');
const { act } = require('react');
const { ThemeProvider } = require('@context/ThemeProvider');
const { useTheme } = require('@hooks/useTheme');
const AsyncStorage = require('@react-native-async-storage/async-storage');

const TestConsumer = ({ onThemeChange }) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  return React.createElement(
    View,
    null,
    React.createElement(Text, { testID: 'theme-bg' }, theme.background),
    React.createElement(Text, { testID: 'mode' }, isDarkMode ? 'dark' : 'light'),
    React.createElement(
      TouchableOpacity,
      {
        testID: 'toggle-btn',
        onPress: () => {
          toggleTheme();
          onThemeChange?.();
        },
      },
      'Toggle'
    )
  );
};

describe('ThemeProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    AsyncStorage.clear();
  });

  it('provee theme light por defecto', async () => {
    const { getByText } = render(
      React.createElement(
        ThemeProvider,
        null,
        React.createElement(TestConsumer)
      )
    );
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByText('#FDFDFD')).toBeTruthy();
    expect(getByText('light')).toBeTruthy();
  });

  it('toggleTheme cambia isDarkMode', async () => {
    const { getByTestId, getByText } = render(
      React.createElement(
        ThemeProvider,
        null,
        React.createElement(TestConsumer)
      )
    );
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByText('light')).toBeTruthy();
    fireEvent.press(getByTestId('toggle-btn'));
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByText('dark')).toBeTruthy();
  });

  it('carga tema guardado desde AsyncStorage', async () => {
    await AsyncStorage.setItem('@APP_THEME', 'dark');
    const { getByText } = render(
      React.createElement(
        ThemeProvider,
        null,
        React.createElement(TestConsumer)
      )
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(getByText('dark')).toBeTruthy();
  });
});