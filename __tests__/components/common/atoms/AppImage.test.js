require('regenerator-runtime/runtime');

jest.mock('@d11/react-native-fast-image', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockFastImage = ({ source, onLoad, onError, onLoadStart, ...props }) => (
    <View
      testID="fast-image"
      onLayout={() => {
        if (source && source.uri) {
          onLoadStart?.();
          setTimeout(() => onLoad?.(), 0);
        }
      }}
      {...props}
    />
  );
  MockFastImage.resizeMode = { cover: 'cover', contain: 'contain' };
  MockFastImage.priority = { normal: 'normal' };
  return MockFastImage;
});
jest.mock('@components/common/icons/imagen-rota.png', () => ({}), { virtual: true });
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      inputBackground: '#F5F2F1',
      skeletonBase: '#E0D8D6',
      primary: '#ff4929',
    },
  }),
}));

const React = require('react');
const { render } = require('@testing-library/react-native');
const AppImage = require('@components/common/atoms/AppImage').default;

describe('AppImage', () => {
  it('renderiza placeholder cuando uri está vacío', () => {
    const { getByTestId } = render(<AppImage uri="" />);
    expect(getByTestId('fast-image')).toBeTruthy();
  });

  it('renderiza placeholder cuando knownBroken', () => {
    const { getByTestId } = render(<AppImage uri="http://x.com/img.jpg" knownBroken />);
    expect(getByTestId('fast-image')).toBeTruthy();
  });
});
