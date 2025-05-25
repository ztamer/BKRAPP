import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import { ProcessErrorEnum } from '@/enums/ProcessErrors';
import { moderateScale } from '@/helpers/dim';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import useTimeout from '@/hooks/useTimeout';
import { DecisionTablesModule, LookupModule } from '@/store/localStore';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export interface IProcessErrorScreenProps {
  errorType: ProcessErrorEnum;
  errorMessage?: string;
}

const ProcessErrorScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.PROCESS_ERROR>) => {
  const { errorType, errorMessage } = route.params;

  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors } = useTheme();
  const { releaseNavigation } = useBlockNavigation(true);
  const setTimeout = useTimeout();
  useBottomTabToggle({ navigation });

  const minAge = useSelector(DecisionTablesModule.selectors.minAgeSelector);

  const navigateToHome = () => {
    releaseNavigation();
    setTimeout(() => {
      navigation.navigate(Pages.HOME_SCREEN);
    }, 500);
  };

  const dispatch = useDispatch();

  const lookupData = useSelector(LookupModule.selectors.lookupSelector);
  const lookupDataLoading = useSelector(
    LookupModule.selectors.lookupLoadingSelector,
  );

  useEffect(() => {
    if (errorType === ProcessErrorEnum.blocked)
      dispatch(
        LookupModule.actions.getLookupAction({
          category: 'rejected_customer',
          name: 'rejected_blocking_period',
        }),
      );
  }, [errorType]);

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
          {errorMessage ?? !lookupDataLoading ? (
            t(`process_error_screen.${errorType}.body.section1`, {
              minAge: minAge ?? '-',
              blockedPeriod:
                lookupData?.find(
                  item => item.key === 'rejected_blocking_period',
                )?.value ?? '30',
            })
          ) : (
            <SkeletonCard
              width={moderateScale(100)}
              height={moderateScale(20)}
            />
          )}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default ProcessErrorScreen;
