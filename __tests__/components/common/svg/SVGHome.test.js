require('regenerator-runtime/runtime');

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: function MockSvg(props) {
      return React.createElement(View, { ...props, testID: 'svg-home-root' });
    },
    Svg: function MockSvgNamed(props) {
      return React.createElement(View, { ...props, testID: 'svg-home-root' });
    },
    Path: function MockPath() {
      return React.createElement(View, { testID: 'svg-path' });
    },
    Rect: function MockRect() {
      return React.createElement(View, { testID: 'svg-rect' });
    },
  };
});

const React = require('react');
const { render } = require('@testing-library/react-native');
const SVGHome = require('@components/common/svg/SVGHome').default;

describe('SVGHome', () => {
  it('exporta un componente por defecto', () => {
    expect(SVGHome).toBeDefined();
    expect(typeof SVGHome).toBe('function');
  });

  it('renderiza el icono', () => {
    const { getByTestId } = render(React.createElement(SVGHome));
    expect(getByTestId('svg-home-root')).toBeTruthy();
  });

  it('acepta fill personalizado', () => {
    const { getByTestId } = render(React.createElement(SVGHome, { fill: '#ff4929' }));
    expect(getByTestId('svg-home-root')).toBeTruthy();
  });
});
