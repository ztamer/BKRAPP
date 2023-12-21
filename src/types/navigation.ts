import type { StackScreenProps } from "@react-navigation/stack";

export type ApplicationStackParamList = {
  WelcomeScreen: undefined;
  ScannerScreen: undefined;
  StartupScreen: undefined;
  Example: undefined;
};

export type ApplicationScreenProps =
  StackScreenProps<ApplicationStackParamList>;
