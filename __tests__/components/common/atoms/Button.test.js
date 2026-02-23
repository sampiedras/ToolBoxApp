require('regenerator-runtime/runtime');

jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      primary: '#ff4929',
      surface: '#FFFFFF',
    },
  }),
}));

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const Button = require('@components/common/atoms/Button').default;

describe('Button', () => {
  it('renderiza el título', () => {
    const { getByText } = render(<Button title="Confirmar" onPress={() => {}} />);
    expect(getByText('Confirmar')).toBeTruthy();
  });

  it('llama onPress al presionar', () => {
    const onPress = jest.fn();
    const { getByText } = render(<Button title="Click" onPress={onPress} />);
    fireEvent.press(getByText('Click'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('muestra ActivityIndicator cuando loading', () => {
    const { queryByText } = render(<Button title="Submit" onPress={() => {}} loading />);
    expect(queryByText('Submit')).toBeNull();
  });

  it('no llama onPress cuando disabled', () => {
    const onPress = jest.fn();
    const { getByText } = render(<Button title="Disabled" onPress={onPress} disabled />);
    fireEvent.press(getByText('Disabled'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('acepta variant secondary', () => {
    const { getByText } = render(<Button title="Secondary" onPress={() => {}} variant="secondary" />);
    expect(getByText('Secondary')).toBeTruthy();
  });
});
