require('regenerator-runtime/runtime');

const React = require('react');
const App = require('../App').default;
const { store } = require('@store');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('@services/authService', () => ({ login: jest.fn() }));
jest.mock('@services/dataService', () => ({ getCarouselsData: jest.fn() }));
jest.mock('react-native', () => {
  const R = require('react');
  return { View: (props) => R.createElement('View', props), Text: (props) => R.createElement('Text', props) };
});
jest.mock('react-native-safe-area-context', () => ({ SafeAreaProvider: ({ children }) => children }));
jest.mock('@navigation', () => {
  const R = require('react');
  const { View } = require('react-native');
  return function MockNav() { return R.createElement(View, { testID: 'mock-navigator' }); };
});

describe('App', () => {
  it('exporta un componente por defecto', () => {
    expect(App).toBeDefined();
    expect(typeof App).toBe('function');
  });

  it('el store tiene getState y dispatch', () => {
    expect(store.getState).toBeDefined();
    expect(store.dispatch).toBeDefined();
    expect(typeof store.getState()).toBe('object');
  });
});
