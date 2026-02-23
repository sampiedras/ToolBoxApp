import Snackbar from 'react-native-snackbar';
import { lightTheme } from '@theme/colors';

const DURATION_SHORT = 3000;

export const showSnackbar = (
  message,
  type = 'error',
  duration = DURATION_SHORT,
) => {
  const colors = {
    error: {
      backgroundColor: lightTheme.primary,
      textColor: '#FFFFFF',
    },
    success: {
      backgroundColor: '#4CAF50',
      textColor: '#FFFFFF',
    },
  };

  Snackbar.show({
    text: message,
    duration,
    backgroundColor: colors[type].backgroundColor,
    textColor: colors[type].textColor,
    action: {
      text: '✕',
      textColor: colors[type].textColor,
      onPress: () => Snackbar.dismiss(),
    },
  });
};

export const showSuccess = (message, duration) =>
  showSnackbar(message, 'success', duration);

export const showError = (message, duration) =>
  showSnackbar(message, 'error', duration);
