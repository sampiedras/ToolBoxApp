require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      surface: '#FFFFFF',
      inputBorder: '#E0D8D6',
      primary: '#ff4929',
    },
  }),
}));
jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: function MockSvg(props) {
      return React.createElement(View, { ...props, testID: 'svg-logo-root' });
    },
    Svg: function MockSvgNamed(props) {
      return React.createElement(View, { ...props, testID: 'svg-logo-root' });
    },
    Path: function MockPath() {
      return React.createElement(View, { testID: 'svg-path' });
    },
  };
});

const React = require('react');
const { render } = require('@testing-library/react-native');
const SVGLogo = require('@components/common/svg/SVGLogo').default;

describe('SVGLogo', () => {
  it('exporta un componente por defecto', () => {
    expect(SVGLogo).toBeDefined();
    expect(typeof SVGLogo).toBe('function');
  });

  it('renderiza usando colores del tema', () => {
    const { getByTestId } = render(React.createElement(SVGLogo));
    expect(getByTestId('svg-logo-root')).toBeTruthy();
  });

  it('acepta props adicionales', () => {
    const { getByTestId } = render(React.createElement(SVGLogo, { width: 100 }));
    expect(getByTestId('svg-logo-root')).toBeTruthy();
  });
});
