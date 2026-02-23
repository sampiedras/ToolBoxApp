require('regenerator-runtime/runtime');

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
jest.mock('@hooks/useTheme', () => ({
  useTheme: () => ({
    theme: {
      surface: '#FFFFFF',
      textPrimary: '#120a09',
      textSecondary: '#6b5e5c',
      primary: '#ff4929',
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

const React = require('react');
const { render, fireEvent } = require('@testing-library/react-native');
const ModalDetail = require('@components/molecules/ModalDetail').default;

describe('ModalDetail', () => {
  const defaultItem = {
    title: 'Test Video',
    imageUrl: 'http://x.com/img.jpg',
    videoUrl: 'http://x.com/v.mp4',
  };

  it('retorna null cuando item es null', () => {
    const { queryByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item: null,
        onClose: () => {},
        onPlay: () => {},
      })
    );
    expect(queryByText('Test Video')).toBeNull();
  });

  it('renderiza título del item', () => {
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item: defaultItem,
        onClose: () => {},
        onPlay: () => {},
      })
    );
    expect(getByText('Test Video')).toBeTruthy();
  });

  it('renderiza descripción cuando existe', () => {
    const item = { ...defaultItem, description: 'Descripción del video' };
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item,
        onClose: () => {},
        onPlay: () => {},
      })
    );
    expect(getByText('Descripción del video')).toBeTruthy();
  });

  it('muestra Reproducir cuando hay videoUrl', () => {
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item: defaultItem,
        onClose: () => {},
        onPlay: () => {},
      })
    );
    expect(getByText('Reproducir')).toBeTruthy();
  });

  it('muestra Video no disponible cuando no hay videoUrl', () => {
    const item = { title: 'Sin video', imageUrl: 'http://x.jpg' };
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item,
        onClose: () => {},
        onPlay: () => {},
      })
    );
    expect(getByText('Video no disponible')).toBeTruthy();
  });

  it('llama onClose al presionar cerrar', () => {
    const onClose = jest.fn();
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item: defaultItem,
        onClose,
        onPlay: () => {},
      })
    );
    fireEvent.press(getByText('✕'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('llama onPlay al presionar Reproducir', () => {
    const onPlay = jest.fn();
    const { getByText } = render(
      React.createElement(ModalDetail, {
        visible: true,
        item: defaultItem,
        onClose: () => {},
        onPlay,
      })
    );
    fireEvent.press(getByText('Reproducir'));
    expect(onPlay).toHaveBeenCalledTimes(1);
  });
});
