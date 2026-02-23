require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const React = require('react');
const { View, Text } = require('react-native');
const { render } = require('@testing-library/react-native');
const { useTheme } = require('@hooks/useTheme');
const { ThemeProvider } = require('@context/ThemeProvider');

const TestConsumer = () => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  return React.createElement(View, { testID: 'consumer' }, [
    React.createElement(Text, { key: 'bg' }, theme.background),
    React.createElement(Text, { key: 'mode' }, isDarkMode ? 'dark' : 'light'),
  ]);
};

describe('useTheme', () => {
  it('lanza error cuando se usa fuera de ThemeProvider', () => {
    const BrokenConsumer = () => {
      useTheme();
      return null;
    };
    expect(() => render(React.createElement(BrokenConsumer))).toThrow(
      'useTheme must be used within ThemeProvider'
    );
  });

  it('retorna theme, isDarkMode y toggleTheme dentro de ThemeProvider', () => {
    const { getByText } = render(
      React.createElement(ThemeProvider, null, React.createElement(TestConsumer))
    );
    expect(getByText('#FDFDFD')).toBeTruthy();
    expect(getByText('light')).toBeTruthy();
  });
});
