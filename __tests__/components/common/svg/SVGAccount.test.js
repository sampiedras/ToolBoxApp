require('regenerator-runtime/runtime');

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: function MockSvg(props) {
      return React.createElement(View, { ...props, testID: 'svg-account-root' });
    },
    Svg: function MockSvgNamed(props) {
      return React.createElement(View, { ...props, testID: 'svg-account-root' });
    },
    Path: function MockPath() {
      return React.createElement(View, { testID: 'svg-path' });
    },
  };
});

const React = require('react');
const { render } = require('@testing-library/react-native');
const SVGAccount = require('@components/common/svg/SVGAccount').default;

describe('SVGAccount', () => {
  it('exporta un componente por defecto', () => {
    expect(SVGAccount).toBeDefined();
    expect(typeof SVGAccount).toBe('function');
  });

  it('renderiza el icono', () => {
    const { getByTestId } = render(React.createElement(SVGAccount));
    expect(getByTestId('svg-account-root')).toBeTruthy();
  });

  it('acepta fill personalizado', () => {
    const { getByTestId } = render(React.createElement(SVGAccount, { fill: '#ff4929' }));
    expect(getByTestId('svg-account-root')).toBeTruthy();
  });
});
