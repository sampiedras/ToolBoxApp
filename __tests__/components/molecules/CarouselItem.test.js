require('regenerator-runtime/runtime');

jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      surface: '#FFFFFF',
      textPrimary: '#120a09',
      inputBorder: '#E0D8D6',
      inputBackground: '#F5F2F1',
    },
  }),
}));
jest.mock('@components/common/atoms/AppImage', () => {
  const React = require('react');
  const { View } = require('react-native');
  return function AppImage() {
    return React.createElement(View, { testID: 'app-image' });
  };
});
jest.mock('@components/molecules/ModalDetail', () => {
  const React = require('react');
  const { View, Text, TouchableOpacity } = require('react-native');
  return function ModalDetail({ visible, item, onClose, onPlay }) {
    if (!visible) return null;
    return React.createElement(
      View,
      { testID: 'modal-detail' },
      React.createElement(Text, null, item?.title),
      React.createElement(TouchableOpacity, { onPress: onClose, testID: 'modal-close' }, 'Cerrar'),
      React.createElement(TouchableOpacity, { onPress: onPlay, testID: 'modal-play' }, 'Reproducir')
    );
  };
});

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const CarouselItem = require('@components/molecules/CarouselItem').default;

describe('CarouselItem', () => {
  const item = {
    title: 'Item Test',
    imageUrl: 'http://x.com/img.jpg',
  };

  it('renderiza el título del item', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      React.createElement(CarouselItem, { item, onPress })
    );
    expect(getByText('Item Test')).toBeTruthy();
  });

  it('llama onPress al presionar el item', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      React.createElement(CarouselItem, { item, onPress })
    );
    fireEvent.press(getByText('Item Test'));
    expect(onPress).toHaveBeenCalledWith(item);
  });

  it('abre modal al presionar botón info', () => {
    const onPress = jest.fn();
    const { getByText, getByTestId } = render(
      React.createElement(CarouselItem, { item, onPress })
    );
    fireEvent.press(getByText('ⓘ'));
    expect(getByTestId('modal-detail')).toBeTruthy();
  });
});
