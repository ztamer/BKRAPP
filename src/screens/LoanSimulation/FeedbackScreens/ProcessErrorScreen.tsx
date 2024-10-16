import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useTimeout from '@/hooks/useTimeout';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export enum ProcessErrorEnum {
  criteria = 'criteria',
  age = 'age',
  blocked = 'blocked',
  niid = 'niid',
  phoneNumber = 'phone_number',
  accountExist = 'account_exist',
  governorateBlacklist = 'governorate_blacklist',
  nidNotValid = 'nid_not_valid',
  userAlreadyExist = 'user_already_exist',
  amlBlacklist = 'aml_blacklist',
}
export type ProcessErrorBusinessCode =
  | ProcessErrorEnum.blocked
  | ProcessErrorEnum.niid
  | ProcessErrorEnum.accountExist
  | ProcessErrorEnum.phoneNumber;

export type ProcessErrorExitReason =
  | ProcessErrorEnum.governorateBlacklist
  | ProcessErrorEnum.nidNotValid
  | ProcessErrorEnum.userAlreadyExist
  | ProcessErrorEnum.amlBlacklist;

export const exceptionProcessErrorEnum: {
  [x: string]: ProcessErrorEnum;
} = {
  'FAB.ONBOARDING.4': ProcessErrorEnum.blocked,
  'FAB.ONBOARDING.7': ProcessErrorEnum.niid,
  'FAB.ONBOARDING.3': ProcessErrorEnum.phoneNumber,
  'FAB.ONBOARDING.1': ProcessErrorEnum.accountExist,
  governorate_blacklist: ProcessErrorEnum.governorateBlacklist,
  nid_not_valid: ProcessErrorEnum.nidNotValid,
  user_already_exist: ProcessErrorEnum.userAlreadyExist,
  aml_blacklist: ProcessErrorEnum.amlBlacklist,
};
export interface IProcessErrorScreenProps {
  errorType: ProcessErrorEnum;
}

const ProcessErrorScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.PROCESS_ERROR>) => {
  const { errorType } = route.params;
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();
  const { releaseNavigation } = useBlockNavigation(true);
  const setTimeout = useTimeout();
  const navigateToHome = () => {
    releaseNavigation();
    setTimeout(() => {
      navigation.navigate(Pages.HOME_SCREEN);
    }, 500);
  };

  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: {
        display: 'none',
      },
    });

    return () =>
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
  }, [navigation]);

  return (
    <FeedbackScreen
      bgColor={colors.primaryLimeLight}
      title={t(`process_error_screen.${errorType}.title`)}
      image={images.illustration[IllustrationName.PROCESS_ERROR]}
      actions={
        <View
          style={[
            layout.fullWidth,
            layout.justifyBetween,
            layout.itemsCenter,
            gutters.rowGap_10,
          ]}>
          <BaseButton
            label={t('loan_plan_success_screen.action2')}
            withShadow
            labelStyle={{ color: colors.primaryLight }}
            width={'100%'}
            type={'darkPrimary'}
            onPress={navigateToHome}
          />
        </View>
      }>
      <View
        style={[
          gutters.paddingVertical_15,
          layout.fullWidth,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.rowGap_15,
        ]}>
        <BaseText
          variant={TextVariant.M}
          style={fonts.alignCenter}
          color={'gray500'}>
          {t(`process_error_screen.${errorType}.body.section1`)}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default ProcessErrorScreen;
