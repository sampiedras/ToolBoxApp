require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const mockToggleTheme = jest.fn();
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: { surface: '#FFFFFF', primary: '#ff4929' },
    toggleTheme: mockToggleTheme,
    isDarkMode: false,
  }),
}));

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const ThemeToggle = require('@components/molecules/ThemeToggle').default;

describe('ThemeToggle', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza el icono de luna cuando isDarkMode es false', () => {
    const { getByText } = render(React.createElement(ThemeToggle));
    expect(getByText('🌙')).toBeTruthy();
  });

  it('llama toggleTheme al presionar', () => {
    const { getByText } = render(React.createElement(ThemeToggle));
    fireEvent.press(getByText('🌙'));
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });
});
