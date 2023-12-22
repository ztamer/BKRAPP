import React from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Pages } from '@/enums/Pages';
import PinCodeInput from '@/components/organism/PinCode/PinCodeInput';
import { moderateScale } from '@/helpers/dim';
import { ApplicationStackParamList } from '@/types/navigation';
import { useTheme } from '@/theme';
import { BaseButton, Illustration } from '@/components/atoms';

import { BuisnessProcessWrapper } from '@/components/template';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';

type OTPModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.REGISTRATION_SCREEN
>;
const OTPModal = () => {
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<OTPModalNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Pages.PASSCODE_SCREEN);
  };
  return (
    <BuisnessProcessWrapper>
      <Illustration name={IllustrationName.OTP} size={IllustrationSize.XL} />
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text
          style={[
            fonts.size_24,
            fonts.bold,
            fonts.dark,
            gutters.marginVertical_16,
          ]}>
          Phone Verification
        </Text>
        <Text style={fonts.dark}>
          We Will send you a one time password on this
        </Text>
        <Text style={[fonts.dark, fonts.bold]}>
          Mobile Number +20 10 1234 5678
        </Text>
      </View>
      <PinCodeInput pinCodeLength={4} />
      <BaseButton
        onPress={handleButtonPress}
        label={'Submit'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default OTPModal;
