import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const LoanEnhancementSuccessScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_ENHANCEMENT_SUCCESS_SCREEN>) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();
  const { isUserAuthenticated } = useCurrentUser();
  useBottomTabToggle({ navigation });

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  const openRequestDetails = () => {
    navigation.navigate(Pages.LOAN_ONBOARDING_REQUEST_DETAILS, {});
  };

  return (
    <FeedbackScreen
      title={t('enhancement_success_screen.title')}
      image={images.illustration[IllustrationName.ENHANCEMENT_SUCCESS]}
      actions={
        <View
          style={[
            layout.fullWidth,
            layout.justifyBetween,
            layout.itemsCenter,
            gutters.rowGap_10,
          ]}>
          {isUserAuthenticated && (
            <BaseButton
              label={t('enhancement_success_screen.action1')}
              withShadow
              width={'100%'}
              labelStyle={{ color: colors.primaryLight }}
              type={'darkPrimary'}
              onPress={openRequestDetails}
            />
          )}
          <BaseButton
            type={'primaryLight'}
            label={
              isUserAuthenticated
                ? t('enhancement_success_screen.action2_authenticated')
                : t('enhancement_success_screen.action2_unauthenticated')
            }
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
          {t('enhancement_success_screen.body.section1')}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default LoanEnhancementSuccessScreen;
