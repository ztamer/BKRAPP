import { UserStyledIcon } from '@/components/atoms/Icons/styled-icons/UserIcon';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { BaseButton } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import Animated, {
  LightSpeedInLeft,
  LightSpeedOutLeft,
} from 'react-native-reanimated';
import { AuthModule } from '@/store/localStore';
import { useDispatch } from 'react-redux';

interface LoginCardProps {
  extraStyle?: StyleProp<ViewStyle>;
}
const LoginCard = ({ extraStyle }: LoginCardProps) => {
  const { layout, gutters, borders, backgrounds, fonts } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login', 'profile']);
  const { isRTL } = useLanguageOrientation();
  const { startKeyClockLogin } = useLoginScreenLogic();
  const dispatch = useDispatch();

  const handleLoginPress = () => {
    dispatch(AuthModule.actions.authLogoutRequestAction());
    setTimeout(() => {
      startKeyClockLogin();
    }, 500);
  };

  return (
    <Animated.View
      style={[
        borders.rounded_20,
        layout.flex_1,
        layout.row,
        layout.justifyBetween,
        layout.center,
        gutters.columnGap_20,
        gutters.paddingVertical_12,
        gutters.paddingHorizontal_20,
        isRTL && layout.rowReverse,
        borders.roundedTopEnd_20,
        borders.roundedTopStart_20,
        backgrounds.primaryLight500,
        extraStyle,
      ]}
      entering={LightSpeedInLeft}
      exiting={LightSpeedOutLeft}>
      <View
        style={[
          layout.row,
          gutters.columnGap_10,
          isRTL && layout.rowReverse,
          layout.center,
          { flex: 2 },
        ]}>
        <UserStyledIcon size={moderateScale(20)} />
        <View>
          <Text
            style={[
              fonts.textDark,
              fonts.bold,
              isRTL ? fonts.textRight : fonts.textLeft,
              isRTL ? fonts.mediumAR : fonts.medium,
            ]}>
            {t('profile:not_signed_in.already_memeber')}
          </Text>
          <Text
            style={[
              fonts.textDark,
              fonts.textLeft,
              isRTL && fonts.textRight,
              isRTL ? fonts.regularAR : fonts.regular,
            ]}>
            {t('profile:not_signed_in.login_into_account')}
          </Text>
        </View>
      </View>

      <View style={{ flex: 1, marginRight: isRTL ? 10 : 0 }}>
        <BaseButton
          onPress={() => handleLoginPress()}
          label={t('login:LoginScreen.Login_btn')}
          type={'darkPrimary'}
          labelStyle={[{ color: '#C3D72D', paddingHorizontal: isRTL ? 5 : 0 }]}
        />
      </View>
    </Animated.View>
  );
};
export default LoginCard;
