import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export enum ProcessErrorType {
  criteria = 'criteria',
  age = 'age',
}

interface IProcessErrorScreenProps {
  errorType?: ProcessErrorType;
}

const ProcessErrorScreen = ({
  navigation,
  errorType = ProcessErrorType.criteria,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN> & IProcessErrorScreenProps) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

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
