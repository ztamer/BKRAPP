import type { StackScreenProps } from '@react-navigation/stack';

export type ApplicationStackParamList = {
  WelcomeScreen: undefined;
  ScannerScreen: undefined;
  StartupScreen: undefined;
  TipsScreen: undefined;
};

export type ApplicationScreenProps =
  StackScreenProps<ApplicationStackParamList>;
