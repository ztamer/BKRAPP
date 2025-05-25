import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { RefreshIcon } from '@/components/atoms/Icons';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Navigator, Pages } from '@/enums/Pages';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import useTimeout from '@/hooks/useTimeout';
import globalApplicationContext from '@/store/globalApplicationContext';
import { ConnectivityService } from '@/store/localStore/connectivity/service';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { AuthModule } from '@/store/localStore';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const connectivityService = new ConnectivityService(globalApplicationContext);

const NoNetworkScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.NO_NETWORK>) => {
  const { t } = useTranslation('common');
  const { images, colors, gutters, layout, fonts } = useTheme();
  const { releaseNavigation } = useBlockNavigation(false);
  const setTimeout = useTimeout();
  const dispatch = useDispatch();
  useBottomTabToggle({ navigation });

  const { isLoggedIn } = useCurrentUser();

  const reconnect = () => {
    connectivityService
      .checkConnectivity()
      .then((res: boolean) => {
        if (typeof res === 'boolean') {
          releaseNavigation();
          if (isLoggedIn) {
            dispatch(AuthModule.actions.whoAmiAction());
          }
          setTimeout(() => {
            try {
              if (route.params.fromOnboarding) {
                navigation
                  .getParent()
                  ?.getParent()
                  ?.navigate(Pages.SPLASH, { fromReconnect: true });

                return;
              }

              if (navigation.canGoBack()) {
                navigation.goBack();
              } else {
                throw new Error('No back stack');
              }
            } catch (error) {
              //@ts-ignore-next-line
              navigation.replace(Navigator.APP, {
                screen: Navigator.HOME,
                params: {
                  screen: Pages.HOME_SCREEN,
                },
              });
            }
          }, 500);
        }
      })
      .catch(console.error);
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
            onPress={reconnect}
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
