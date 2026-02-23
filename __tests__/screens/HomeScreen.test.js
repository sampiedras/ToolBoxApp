require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
const mockFetchCarousels = jest.fn(() => ({ type: 'data/fetchCarousels' }));
jest.mock('@store/slices/dataSlice', () => {
  const actual = jest.requireActual('@store/slices/dataSlice');
  return { ...actual, fetchCarousels: (...args) => mockFetchCarousels(...args) };
});
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      background: '#FDFDFD',
      textSecondary: '#6b5e5c',
    },
  }),
}));
jest.mock('@components/common/atoms/Snackbar', () => ({ showError: jest.fn() }));
jest.mock('@components/molecules/ThemeToggle', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="theme-toggle" />;
});
jest.mock('@components/molecules/Carousel', () => {
  const React = require('react');
  const { View, Text, TouchableOpacity } = require('react-native');
  return function Carousel({ carousel, onItemPress }) {
    return (
      <View testID={`carousel-${carousel?.id || 'default'}`}>
        <Text>{carousel?.title || 'Carousel'}</Text>
        {(carousel?.items || []).map((item, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => onItemPress(item)}
            testID={`carousel-item-${i}`}
          >
            <Text>{item.title || item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };
});
jest.mock('@components/molecules/CarouselSkeleton', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="carousel-skeleton" />;
});
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
}));

const React = require('react');
const { Provider } = require('react-redux');
const { configureStore } = require('@reduxjs/toolkit');
const { render } = require('@testing-library/react-native');
const HomeScreen = require('@screens/HomeScreen').default;
const authReducer = require('@store/slices/authSlice').default;
const dataReducer = require('@store/slices/dataSlice').default;

const createStore = (preloadedState = {}) =>
  configureStore({
    reducer: {
      auth: authReducer,
      data: dataReducer,
    },
    preloadedState: {
      auth: {},
      data: preloadedState.data || { carousels: [], status: 'idle', error: null },
    },
  });

const renderWithStore = (state = {}) =>
  render(
    <Provider store={createStore(state)}>
      <HomeScreen />
    </Provider>
  );

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('dispara fetchCarousels al montar', () => {
    renderWithStore();
    expect(mockFetchCarousels).toHaveBeenCalled();
  });

  it('muestra CarouselSkeleton cuando status es loading', () => {
    const { getByTestId } = renderWithStore({
      data: { carousels: [], status: 'loading', error: null },
    });
    expect(getByTestId('carousel-skeleton')).toBeTruthy();
  });

  it('muestra "No carousels available" cuando carousels está vacío', () => {
    const { getByText } = renderWithStore({
      data: { carousels: [], status: 'succeeded', error: null },
    });
    expect(getByText('No carousels available')).toBeTruthy();
  });

  it('renderiza Carousel cuando hay datos', () => {
    const carousels = [
      { id: '1', title: 'Series', items: [{ title: 'Item 1', videoUrl: 'http://x.com/v.mp4' }] },
    ];
    const { getByTestId } = renderWithStore({
      data: { carousels, status: 'succeeded', error: null },
    });
    expect(getByTestId('carousel-1')).toBeTruthy();
  });
});
