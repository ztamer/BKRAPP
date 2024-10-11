import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { Pages } from '@/enums/Pages';
import { LoanStatusEnum } from '@/hooks/useLoanAlertProps';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { LoanRequest } from '@/types/schemas/loan';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

const SubmitSuccessScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_ONBOARDING_FEEDBACK_SUCCESS>) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();

  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );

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

  const openRequestDetails = () => {
    navigation.navigate(Pages.LOAN_ONBOARDING_REQUEST_DETAILS, {
      type: loanRequest?.status || LoanStatusEnum.ENHANCE_UNDER_REVIEW,
    });
  };

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  return (
    <FeedbackScreen
      title={t('loan_request_success_screen.title')}
      image={images.common.offerImg}
      actions={
        <View
          style={[
            layout.fullWidth,
            layout.justifyBetween,
            layout.itemsCenter,
            gutters.rowGap_10,
          ]}>
          <BaseButton
            label={t('loan_request_success_screen.action1')}
            withShadow
            labelStyle={{ color: colors.primaryLight }}
            width={'100%'}
            type={'darkPrimary'}
            onPress={openRequestDetails}
          />
          <BaseButton
            type={'primaryLight'}
            label={t('loan_plan_success_screen.action2')}
            width={'100%'}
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
        <BaseText variant={TextVariant.M} style={fonts.alignCenter}>
          {t('loan_request_success_screen.body.section1')}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default SubmitSuccessScreen;
