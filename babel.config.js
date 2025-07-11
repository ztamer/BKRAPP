/** @type {import('ts-jest').JestConfigWithTsJest} */

const ReactCompilerConfig = {
  target: '18',
};

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['babel-plugin-react-compiler', ReactCompilerConfig],
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.js', '.json'],
        alias: {
          '@': './src',
        },
      },
    ],
    '@babel/plugin-transform-export-namespace-from',
    'inline-dotenv',
    'react-native-reanimated/plugin', // needs to be last
  ],
};
