module.exports = {
  preset: 'react-native',
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'node'],
  setupFilesAfterEnv: [
    './node_modules/react-native-gesture-handler/jestSetup.js',
    '<rootDir>/jest.setup.js',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?react-native|@react-native|@react-native-community|@react-navigation|ky)',
  ],
  testPathIgnorePatterns: [
    '\\.snap$',
    '\\.mock$',
    '<rootDir>/e2e/',
    '<rootDir>/node_modules/',
    '<rootDir>/.history/',
  ],
  collectCoverageFrom: [
    '<rootDir>/src/components/**/*.jsx',
    '<rootDir>/src/App.jsx',
    '<rootDir>/src/components/**/*.tsx',
    '<rootDir>/src/App.tsx',
  ],
  coverageReporters: ['html', 'text', 'text-summary', 'cobertura', 'lcov'],
  reporters: ['default'],
  testMatch: ['**/*.test.ts?(x)', '**/*.test.js?(x)'],
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  moduleNameMapper: {
    uuid: require.resolve('uuid'),
  },
};
