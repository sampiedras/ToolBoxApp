require('regenerator-runtime/runtime');

const mockSnackbarShow = jest.fn();
const mockSnackbarDismiss = jest.fn();
jest.mock('react-native-snackbar', () => ({
  __esModule: true,
  default: {
    show: mockSnackbarShow,
    dismiss: mockSnackbarDismiss,
  },
}));

const { showSnackbar, showSuccess, showError } = require('@components/common/atoms/Snackbar');

describe('Snackbar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('showSnackbar llama Snackbar.show con mensaje', () => {
    showSnackbar('Error de red', 'error');
    expect(mockSnackbarShow).toHaveBeenCalledWith(
      expect.objectContaining({
        text: 'Error de red',
        backgroundColor: expect.any(String),
        textColor: expect.any(String),
      })
    );
  });

  it('showError usa tipo error', () => {
    showError('Credenciales inválidas');
    expect(mockSnackbarShow).toHaveBeenCalledWith(
      expect.objectContaining({ text: 'Credenciales inválidas' })
    );
  });

  it('showSuccess usa tipo success', () => {
    showSuccess('Guardado correctamente');
    expect(mockSnackbarShow).toHaveBeenCalledWith(
      expect.objectContaining({ text: 'Guardado correctamente' })
    );
  });

  it('acepta duration personalizado', () => {
    showSnackbar('Test', 'error', 5000);
    expect(mockSnackbarShow).toHaveBeenCalledWith(
      expect.objectContaining({ duration: 5000 })
    );
  });
});
