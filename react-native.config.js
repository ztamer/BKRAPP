module.exports = {
  dependencies: {
    'react-native-flipper': process.env.NO_FLIPPER
      ? { platforms: { ios: null } }
      : {},
  },
  project: {
    ios: {
      sourceDir: './ios',
    },
    android: {},
  },
  assets: ['./src/theme/assets/fonts/IBMPlexSans'],
};
