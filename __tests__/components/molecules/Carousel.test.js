require('regenerator-runtime/runtime');

jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      textPrimary: '#120a09',
    },
  }),
}));
jest.mock('@components/molecules/CarouselItem', () => {
  const React = require('react');
  const { TouchableOpacity, Text } = require('react-native');
  return function CarouselItem({ item, onPress }) {
    return (
      <TouchableOpacity onPress={onPress} testID={`item-${item?.title || 'default'}`}>
        <Text>{item?.title}</Text>
      </TouchableOpacity>
    );
  };
});

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const Carousel = require('@components/molecules/Carousel').default;

describe('Carousel', () => {
  it('renderiza el título del carousel', () => {
    const carousel = { title: 'Series', items: [], type: 'thumb' };
    const { getByText } = render(
      React.createElement(Carousel, { carousel, onItemPress: () => {} })
    );
    expect(getByText('Series')).toBeTruthy();
  });

  it('llama onItemPress cuando se presiona un item', () => {
    const onItemPress = jest.fn();
    const carousel = {
      title: 'Series',
      type: 'thumb',
      items: [{ title: 'Item 1', imageUrl: 'http://x.com/1.jpg' }],
    };
    const { getByTestId } = render(
      React.createElement(Carousel, { carousel, onItemPress })
    );
    fireEvent.press(getByTestId('item-Item 1'));
    expect(onItemPress).toHaveBeenCalledWith(carousel.items[0]);
  });

  it('no falla cuando onItemPress es undefined', () => {
    const carousel = {
      title: 'Test',
      type: 'thumb',
      items: [{ title: 'A', imageUrl: 'http://a.jpg' }],
    };
    const { getByTestId } = render(
      React.createElement(Carousel, { carousel })
    );
    expect(() => fireEvent.press(getByTestId('item-A'))).not.toThrow();
  });
});
