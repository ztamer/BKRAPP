import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { AppScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { moderateScale } from '@/helpers/dim';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';
import { toggleOtpModalAction } from '@/store/localStore/userIdentityStore/action';
import { useDispatch } from 'react-redux';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';

const ChangeMobileNumberOrEmail = ({
  navigation,
}: AppScreenProps<Pages.CHANGE_MOBILE_OR_EMAIL>) => {
  const { gutters, layout, colors } = useTheme();
  const { t } = useTranslation(['profile', 'login']);
  useBottomTabToggle({ navigation });
  const {
    otpType,
    handleChangeEmailOrPhone,
    recipient,
    handleRecipientChange,
  } = useOTPChallengeMethods();

  const [mobileNumber, setMobileNumber] = useState<string>(recipient ?? '');
  const [email, setEmail] = useState<string>(recipient ?? '');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const dispatch = useDispatch();

  const isMobileEdit = otpType === 'SMS';

  // Function to validate the mobile number or email
  const isValidInput = (mobileEdit: boolean, value: string) => {
    if (mobileEdit) {
      return /^01[0-9]{9}$/.test(value) || /^٠١[٠-٩]{9}$/.test(value);
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return value !== '' && emailRegex.test(value);
  };
  // computed
  useEffect(() => {
    if (isValidInput(isMobileEdit, isMobileEdit ? mobileNumber : email)) {
      handleChangeEmailOrPhone();
    }
  }, [mobileNumber, email]);

  const handleSubmittion = ({
    newPhoneNumber,
    newEmail,
  }: {
    newPhoneNumber?: string;
    newEmail?: string;
  }) => {
    handleRecipientChange({
      email: newEmail,
      phoneNumber: newPhoneNumber,
      cb: () => {
        setSubmitting(false);
        setTimeout(() => {
          navigation.goBack();
          dispatch(toggleOtpModalAction(true));
        }, 500);
      },
    });
  };

  return (
    <SafeScreen
      title={
        isMobileEdit
          ? t('login:ChangeRecipient.change_number')
          : t('login:ChangeRecipient.change_email')
      }
      displayBackIcon
      customBackAction={() => {
        dispatch(toggleOtpModalAction(true));
        navigation.goBack();
      }}>
      <View
        style={[
          layout.flex_1,
          layout.col,
          layout.justifyBetween,
          gutters.paddingHorizontal_20,
        ]}>
        <View
          style={[
            gutters.marginVertical_16,
            layout.justifyBetween,
            gutters.rowGap_14,
          ]}>
          <BaseText
            textAlign={'left'}
            style={{
              color: colors.gray500,
              fontWeight: '400',
              fontSize: moderateScale(16),
            }}>
            {isMobileEdit
              ? t('login:ChangeRecipient.change_number_title')
              : t('login:ChangeRecipient.change_email_title')}
          </BaseText>

          <View style={[layout.row, gutters.columnGap_14]}>
            {isMobileEdit ? (
              <TextInputField
                key={'new-mobile'}
                keyboardType={'phone-pad'}
                onChangeText={(newMob: string) => {
                  setMobileNumber(newMob);
                }}
                value={mobileNumber}
              />
            ) : (
              <TextInputField
                key={'new-email'}
                keyboardType={'email-address'}
                onChangeText={(e: string) => {
                  setEmail(e);
                }}
                value={email}
              />
            )}
          </View>
          <BaseText
            textAlign={'left'}
            style={{
              color: colors.gray500,
              fontWeight: '400',
              fontSize: moderateScale(14),
            }}>
            {isMobileEdit
              ? t('login:ChangeRecipient.change_number_description')
              : t('login:ChangeRecipient.change_email_description')}
          </BaseText>
        </View>
        <View style={[layout.fullWidth, gutters.marginBottom_10]}>
          <BaseButton
            onPress={() => {
              setSubmitting(true);
              handleSubmittion({
                newEmail: isMobileEdit ? undefined : email,
                newPhoneNumber: isMobileEdit ? mobileNumber : undefined,
              });
            }}
            isLoading={submitting}
            width={layout.fullWidth}
            label={t('login:ChangeRecipient.send_otp')}
            type={'darkPrimary'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            disabled={
              !isValidInput(
                isMobileEdit,
                isMobileEdit ? mobileNumber : email,
              ) || submitting
            }
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default ChangeMobileNumberOrEmail;
