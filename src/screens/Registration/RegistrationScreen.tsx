import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { EyeIcon } from '@/theme/assets/svg';
import { Dim, moderateScale } from '@/helpers/dim';
import CheckBox from '@/components/atoms/CheckBox';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInput } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';

type RegistrationScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
    Pages.REGISTRATION_SCREEN
>;
const RegistrationScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<RegistrationScreenNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
  };
  return (
    <BuisnessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>
          Registration
        </Text>
        <Text style={fonts.dark}>
          Let’s get started with your mobile number
        </Text>
        <View
          style={[
            layout.fullWidth,
            gutters.rowGap_12,
            gutters.marginVertical_12,
          ]}>
          <TextInput
            height={Dim.getDimension(45)}
            placeholder={'+20 Mobile Number'}
            onChangeText={() => console.log('on change')}
            value={''}
          />
          <TextInput
            placeholder={'password'}
            rightAccessory={() => (
              <EyeIcon width={moderateScale(24)} height={moderateScale(24)} />
            )}
            height={Dim.getDimension(45)}
            onChangeText={() => console.log('on change')}
            value={''}
          />
        </View>
        <View style={[layout.row]}>
          <CheckBox
            selected={true}
            labelWidth={moderateScale(200)}
            label={'I have read and accept the FAB'}
            onPress={() => console.log('handleReadAll')}
            showCheckBox
          />
          <TouchableOpacity onPress={() => console.log('open terms of use')}>
            <Text style={[fonts.textUnderLine, fonts.textTermsOfUse]}>
              Terms of use
            </Text>
          </TouchableOpacity>
        </View>
        <View style={[layout.row, gutters.colGap_10]}>
          <Text style={fonts.textSecondary}> I have already </Text>
          <TouchableOpacity onPress={() => console.log('open terms of use')}>
            <Text style={[fonts.textUnderLine, fonts.textSecondary]}>
              An account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={'Continue'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default RegistrationScreen;
