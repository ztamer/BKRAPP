import type { StackScreenProps } from '@react-navigation/stack';

export type ApplicationStackParamList = {
	WelcomeScreen: undefined;
	Scanner: undefined;
	Startup: undefined;
	Example: undefined;
};

export type ApplicationScreenProps =
	StackScreenProps<ApplicationStackParamList>;
