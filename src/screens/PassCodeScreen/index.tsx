import React from 'react';
import { Text, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { ImageVariant, BaseButton } from '@/components/atoms';
import { BuisnessProcessWrapper } from '@/components/template';
import { useTheme } from '@/theme';

type OTPModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.REGISTRATION_SCREEN
>;
const PassCodeScreen = () => {
  const { fonts, layout, gutters, images } = useTheme();
  const navigation = useNavigation<OTPModalNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Pages.SCANNER_SCREEN);
  };
  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      <ImageVariant
        source={images.otp.passcode_illustration}
        height={moderateScale(249)}
        width={moderateScale(349)}
        style={layout.itemsCenter}
      />
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text
          style={[
            fonts.size_24,
            fonts.bold,
            fonts.dark,
            gutters.marginVertical_16,
          ]}>
          Add passcode
        </Text>
      </View>
      <Text style={fonts.dark}>
        You will use this code in case of reopen the app instead of OTP, next
        times.
      </Text>
      <BaseButton
        onPress={handleButtonPress}
        label={'Done'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(259)}
        height={moderateScale(39)}
      />
    </BuisnessProcessWrapper>
  );
};
export default PassCodeScreen;
