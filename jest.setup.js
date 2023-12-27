// import 'whatwg-fetch';
import 'react-native-gesture-handler/jestSetup';
import '@testing-library/jest-native/extend-expect';
import mockDeviceInfo from 'react-native-device-info/jest/react-native-device-info-mock';

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

// Silence the warning: Animated: `useNativeDriver` is not supported because the native animated module is missing
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
jest.mock('react-native-webview', () => ({
  default: () => jest.fn(), // or any mocked component instead of native view,
}));

jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');

  RN.InteractionManager = {
    runAfterInteractions: f => f(),
  };

  return RN;
});

jest.mock('react-native-document-picker', () => ({
  pick: jest.fn(),
  pickMultiple: jest.fn(),
  types: 'application/pdf',
}));
jest.mock('react-native-blob-util', () => {
  return {
    fetch: {
      uploadProgress: jest.fn(),
    },
  };
});
jest.mock('react-native-permissions', () => {
  return {
    RNPermissions: {},
    PERMISSIONS: {
      IOS: {},
      ANDROID: {},
    },
  };
});
jest.mock('react-native-device-info', () => mockDeviceInfo);
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');
