module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.ts', '.tsx', '.js', '.json'],
        alias: {
          '@api': './src/api',
          '@api/*': './src/api/*',
          '@features': './src/features',
          '@features/*': './src/features/*',
          '@navigation': './src/navigation',
          '@navigation/*': './src/navigation/*',
          '@store': './src/store',
          '@store/*': './src/store/*',
          '@theme': './src/theme',
          '@theme/*': './src/theme/*',
          '@utils': './src/utils',
          '@utils/*': './src/utils/*',
          '@components': './src/components',
          '@components/*': './src/components/*',
          '@mock': './src/mock',
          '@mock/*': './src/mock/*',
        },
      },
    ],
  ],
};
