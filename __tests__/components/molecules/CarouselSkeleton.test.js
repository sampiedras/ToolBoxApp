require('regenerator-runtime/runtime');

jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      skeletonBase: '#E0D8D6',
    },
  }),
}));

const React = require('react');
const { render } = require('@testing-library/react-native');
const CarouselSkeleton = require('@components/molecules/CarouselSkeleton').default;

describe('CarouselSkeleton', () => {
  it('renderiza el componente', () => {
    const { toJSON } = render(React.createElement(CarouselSkeleton));
    expect(toJSON()).toBeTruthy();
  });
});
