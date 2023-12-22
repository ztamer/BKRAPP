import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';

type WelcomeScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  'RegistrationScreen'
>;
const OTPScreen = () => {
  const { fonts, layout, gutters, images } = useTheme();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate('ScannerScreen');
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
        <Text style={[fonts.size_24, fonts.bold, fonts.dark]}>
          Phone Verification
        </Text>
        <Text style={fonts.dark}>
          Let’s get started with your mobile number
        </Text>
        <Text style={fonts.dark}>+216 12345667</Text>
      </View>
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
export default OTPScreen;
