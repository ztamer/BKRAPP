import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../../theme';
import { BuisnessProcessWrapper } from '../../components/template';
import { moderateScale } from '../../helpers/dim';
import BaseButton from '../../components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '../../types/navigation';
import ImageVariant from '../../components/atoms/ImageVariant/ImageVariant';
import { Pages } from '@/enums/Pages';
import PinCodeInput from '@/components/organism/PinCode/PinCodeInput';

type OTPModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.REGISTRATION_SCREEN
>;
const OTPModal = () => {
  const { fonts, layout, gutters, images } = useTheme();
  const navigation = useNavigation<OTPModalNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Pages.PASSCODE_SCREEN);
  };
  return (
    <BuisnessProcessWrapper>
      <ImageVariant
        source={images.otp.illustration}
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
