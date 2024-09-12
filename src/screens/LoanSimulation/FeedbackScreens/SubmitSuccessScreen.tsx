import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const SubmitSuccessScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();

  const openRequestDetails = () => {};

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  return (
    <FeedbackScreen
      title={t('loan_request_success.title')}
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
            label={t('loan_request_success.action1')}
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
          {t('loan_request_success.body.section1')}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default SubmitSuccessScreen;
