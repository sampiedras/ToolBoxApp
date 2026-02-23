import React from 'react';
import { Provider } from 'react-redux';
import { store } from '@store';
import { ThemeProvider } from '@context/ThemeProvider';
import RootNavigator from '@navigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <RootNavigator />
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
