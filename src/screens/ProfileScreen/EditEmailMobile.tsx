import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useDispatch } from 'react-redux';
import { updateProfileAction } from '@/store/localStore/userIdentityStore/action';

const EditEmailMobile = ({
  route,
}: // navigation,
UserProfileScreenProps<Pages.EDIT_MOBILE_OR_EMAIL>) => {
  const { gutters, layout, borders } = useTheme();
  const { isMobileEdit } = route.params;
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const dispatch = useDispatch();
  const handleOTPVerification = () => {
    dispatch(
      updateProfileAction({
        type: isMobileEdit ? 'PHONE_NUMBER' : 'EMAIL',
        value: isMobileEdit ? mobileNumber : email,
      }),
    );
    //navigation.navigate(Pages.VERIFY_MOBILE_OR_EMAIL, { mobileNumber, email, isMobileEdit });
  };
  // Function to validate the mobile number or email
  const isValidInput = () => {
    if (isMobileEdit) {
      return (
        /^[0]{1}[1]{1}[0-9]{9}$/.test(mobileNumber) ||
        /^[٠]{1}[١]{1}[٠-٩]{9}$/.test(mobileNumber)
      );
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return email !== '' && emailRegex.test(email);
  };
  return (
    <SafeScreen
      title={isMobileEdit ? 'Edit mobile number' : 'Edit email address'}
      displayBackIcon>
      <View
        style={[
          layout.col,
          layout.justifyBetween,
          layout.height90,
          gutters.paddingHorizontal_20,
        ]}>
        <View>
          <View
            style={[
              gutters.marginVertical_16,
              layout.justifyBetween,
              gutters.rowGap_14,
            ]}>
            <BaseText variant={TextVariant.M} textAlign={'left'}>
              {isMobileEdit ? 'Change phone number' : 'Enter new email address'}
            </BaseText>
            <View style={[layout.row, gutters.columnGap_14]}>
              {isMobileEdit ? (
                <TextInputField
                  key={'new-mobile'}
                  keyboardType={'phone-pad'}
                  placeholder={'000 000 0000'}
                  onChangeText={(newMob: string) => {
                    setMobileNumber(newMob);
                  }}
                  value={mobileNumber}
                  style={[borders.rounded_12, { elevation: 2 }]}
                />
              ) : (
                <View style={gutters.rowGap_12}>
                  <TextInputField
                    customStyle={{
                      container: {
                        width: moderateScale(330),
                      },
                    }}
                    key={'new-email'}
                    keyboardType={'email-address'}
                    placeholder={'test.test@test.com'}
                    onChangeText={(e: string) => {
                      setEmail(e);
                    }}
                    value={email}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
        <View style={(layout.center, layout.fullWidth)}>
          <BaseButton
            onPress={handleOTPVerification}
            width={layout.fullWidth}
            label={'Verify with OTP'}
            type={'darkPrimary'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            disabled={!isValidInput()}
            style={[gutters.marginBottom_24]}
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default EditEmailMobile;
