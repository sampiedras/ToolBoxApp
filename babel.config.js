module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.json'],
        alias: {
          '@api': './src/api',
          '@services': './src/services',
          '@store': './src/store',
          '@components': './src/components',
          '@screens': './src/screens',
          '@hooks': './src/hooks',
          '@utils': './src/utils',
          '@context': './src/context',
          '@theme': './src/theme',
          '@navigation': './src/navigation',
          '@assets': './src/assets',
        },
      },
    ]
  ],
};
