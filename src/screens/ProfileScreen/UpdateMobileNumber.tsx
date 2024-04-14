import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import {
  BaseButton,
  BaseText,
  ImageVariant,
  TextInputField,
} from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';

const UpdateMobileNumber = ({
  navigation,
}: UserProfileScreenProps<Pages.EDIT_MOBILE_NUMBER>) => {
  const { gutters, borders, layout, fonts, images, common } = useTheme();
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const handleOTPVerification = () => {
    navigation.navigate(Pages.VERIFY_MOBILE_NUMBER, {
      mobileNumber,
    });
  };
  // Function to validate the mobile number
  const isValidMobileNumber = (input: string) => {
    return (
      /^[0]{1}[1]{1}[0-9]{9}$/.test(input) ||
      /^[٠]{1}[١]{1}[٠-٩]{9}$/.test(input)
    );
  };
  return (
    <SafeScreen title={'Edit mobile number'} displayBackIcon>
      <View
        style={[
          gutters.marginVertical_16,
          common.width90,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          Enter new mobile number
        </BaseText>
        <View style={[layout.row, gutters.columnGap_14]}>
          <View
            style={[
              common.textInputContainer,
              layout.rowHCenter,
              common.roundedInputContainer,
              gutters.paddingHorizontal_5,
              { width: moderateScale(60) },
            ]}>
            <ImageVariant
              source={images.flag}
              resizeMode={'contain'}
              style={[layout.z1, layout.flex_1, layout.itemsCenter]}
            />
            <BaseText variant={TextVariant.M}>+20</BaseText>
          </View>
          <TextInputField
            keyboardType={'phone-pad'}
            placeholder={'000 000 0000'}
            onChangeText={(newMob: string) => {
              console.log('new Mobile verification ');
              setMobileNumber(newMob);
            }}
            value={mobileNumber}
          />
        </View>
      </View>
      <View style={layout.center}>
        <BaseButton
          label={'Verify with OTP'}
          onPress={handleOTPVerification}
          style={[
            borders.rounded_16,
            gutters.marginVertical_16,
            gutters.marginBottom_40,
          ]}
          disabled={!isValidMobileNumber(mobileNumber)}
          labelStyle={fonts.size_14}
          width={moderateScale(330)}
          height={moderateScale(50)}
        />
      </View>
    </SafeScreen>
  );
};

export default UpdateMobileNumber;
