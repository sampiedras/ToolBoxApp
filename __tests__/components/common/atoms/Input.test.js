require('regenerator-runtime/runtime');

jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      textPrimary: '#120a09',
      inputBackground: '#F5F2F1',
      inputBorder: '#E0D8D6',
      primary: '#ff4929',
      textSecondary: '#6b5e5c',
    },
  }),
}));
jest.mock('@components/common/svg/SVGAccount', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="svg-account" />;
});

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const Input = require('@components/common/atoms/Input').default;

describe('Input', () => {
  it('renderiza label cuando se pasa', () => {
    const { getByText } = render(
      <Input label="Email" value="" onChangeText={() => {}} placeholder="" />
    );
    expect(getByText('Email')).toBeTruthy();
  });

  it('renderiza placeholder', () => {
    const { getByPlaceholderText } = render(
      <Input value="" onChangeText={() => {}} placeholder="Escribe aquí" />
    );
    expect(getByPlaceholderText('Escribe aquí')).toBeTruthy();
  });

  it('llama onChangeText al cambiar texto', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <Input value="" onChangeText={onChangeText} placeholder="Test" />
    );
    fireEvent.changeText(getByPlaceholderText('Test'), 'nuevo');
    expect(onChangeText).toHaveBeenCalledWith('nuevo');
  });

  it('muestra el valor actual', () => {
    const { getByDisplayValue } = render(
      <Input value="actual" onChangeText={() => {}} placeholder="" />
    );
    expect(getByDisplayValue('actual')).toBeTruthy();
  });
});
