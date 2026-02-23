const path = require('path');
const root = __dirname;

const reactNativePreset = require('react-native/jest-preset');
const { transform: presetTransform, ...presetRest } = reactNativePreset;

const moduleNameMapper = {
    '^@store$': path.join(root, 'src/store'),
    '^@store/(.*)$': path.join(root, 'src/store') + '/$1',
    '^@context/(.*)$': path.join(root, 'src/context') + '/$1',
    '^@theme/(.*)$': path.join(root, 'src/theme') + '/$1',
    '^@navigation$': path.join(root, 'src/navigation'),
    '^@navigation/(.*)$': path.join(root, 'src/navigation') + '/$1',
    '^@components/(.*)$': path.join(root, 'src/components') + '/$1',
    '^@screens/(.*)$': path.join(root, 'src/screens') + '/$1',
    '^@hooks/(.*)$': path.join(root, 'src/hooks') + '/$1',
    '^@api/(.*)$': path.join(root, 'src/api') + '/$1',
    '^@services/(.*)$': path.join(root, 'src/services') + '/$1',
    '^@utils/(.*)$': path.join(root, 'src/utils') + '/$1',
    '^@assets/(.*)$': path.join(root, 'src/assets') + '/$1',
};

module.exports = {
  ...presetRest,
  transform: presetTransform,
  rootDir: root,
  testMatch: ['**/__tests__/**/*.test.js'],
  setupFiles: Array.isArray(presetRest.setupFiles) ? presetRest.setupFiles : [],
  moduleNameMapper,
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|@react-navigation|react-redux|@reduxjs|immer|react-native-svg)/)',
  ],
};
