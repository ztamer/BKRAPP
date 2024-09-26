import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { RefreshIcon } from '@/components/atoms/Icons';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import useTimeout from '@/hooks/useTimeout';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const NoNetworkScreen = ({ navigation }: AppScreenProps<Pages.NO_NETWORK>) => {
  const { t } = useTranslation('common');
  const { images, colors, gutters, layout, fonts } = useTheme();
  const { releaseNavigation } = useBlockNavigation(false);
  const setTimeout = useTimeout();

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

  const navigateToHome = () => {
    releaseNavigation();

    setTimeout(() => {
      navigation.navigate(Pages.HOME_SCREEN);
    }, 500);
  };

  return (
    <FeedbackScreen
      title={t('no_internet_screen.title')}
      image={images.illustration[IllustrationName.NO_NETWORK]}
      bgColor={colors.primaryLimeLight}
      actions={
        <View
          style={[
            layout.fullWidth,
            layout.justifyBetween,
            layout.itemsCenter,
            gutters.rowGap_10,
            gutters.marginBottom_50,
          ]}>
          <BaseButton
            label={t('no_internet_screen.action')}
            leftIcon={
              <RefreshIcon color={colors.primaryLight} height={20} width={20} />
            }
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
          {t(`no_internet_screen.body`)}
        </BaseText>
      </View>
    </FeedbackScreen>
  );
};

export default NoNetworkScreen;
