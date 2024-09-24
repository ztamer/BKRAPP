import { UserStyledIcon } from '@/components/atoms/Icons/styled-icons/UserIcon';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { BaseButton } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';

interface LoginCardProps {
  extraStyle?: StyleProp<ViewStyle>;
}
const LoginCard = ({ extraStyle }: LoginCardProps) => {
  const { layout, gutters, borders, backgrounds, fonts } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const { startKeyClockLogin } = useLoginScreenLogic();

  const handleLoginPress = () => {
    void startKeyClockLogin();
  };
  return (
    <View
      style={[
        borders.rounded_20,
        layout.flex_1,
        layout.row,
        layout.justifyBetween,
        layout.center,
        gutters.columnGap_20,
        gutters.paddingVertical_12,
        gutters.paddingHorizontal_20,
        borders.roundedTopEnd_20,
        borders.roundedTopStart_20,
        backgrounds.primaryLight500,
        extraStyle,
      ]}>
      <View
        style={[layout.row, gutters.columnGap_10, layout.center, { flex: 2 }]}>
        <UserStyledIcon size={moderateScale(20)} />
        <View>
          <Text style={[fonts.textDark, fonts.bold, fonts.textLeft]}>
            {t('already_registered')}
          </Text>
          <Text style={[fonts.textDark, fonts.textLeft]}>
            {t('login_description')}
          </Text>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        <BaseButton
          onPress={() => handleLoginPress()}
          label={t('login:LoginScreen.Login_btn')}
          type={'darkPrimary'}
          labelStyle={[{ color: '#C3D72D' }]}
        />
      </View>
    </View>
  );
};
export default LoginCard;
