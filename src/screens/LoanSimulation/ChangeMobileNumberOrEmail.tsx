import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { moderateScale } from '@/helpers/dim';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';

const ChangeMobileNumberOrEmail =
  ({}: ApplicationScreenProps<Pages.CHANGE_MOBILE_OR_EMAIL>) => {
    const { gutters, layout, borders, fonts, colors } = useTheme();
    const { t } = useTranslation(['profile']);

    const {
      otpType,
      handleChangeEmailOrPhone,
      otpPhone,
      otpEmail,
      handleRecipientChange,
    } = useOTPChallengeMethods();

    const [mobileNumber, setMobileNumber] = useState<string>(otpPhone ?? '');
    const [email, setEmail] = useState<string>(otpEmail ?? '');

    // computed
    const isMobileEdit = otpType === 'phone';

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
        title={
          isMobileEdit
            ? t('edit_phone_number_title')
            : t('edit_email_address_title')
        }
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
              <BaseText
                textAlign={'left'}
                style={{
                  color: colors.gray500,
                  fontWeight: '400',
                  fontSize: moderateScale(16),
                }}>
                {isMobileEdit
                  ? t('phone_number_label')
                  : t('email_address_label')}
              </BaseText>
              <View style={[layout.row, gutters.columnGap_14]}>
                {isMobileEdit ? (
                  <TextInputField
                    key={'new-mobile'}
                    keyboardType={'phone-pad'}
                    onChangeText={(newMob: string) => {
                      setMobileNumber(newMob);
                      if (newMob.length === 11) {
                        handleChangeEmailOrPhone(otpType, newMob);
                      }
                    }}
                    value={mobileNumber}
                    customStyle={{
                      textContainer: [
                        borders.rounded_12,
                        gutters.paddingHorizontal_16,
                        {
                          borderWidth: 2,
                          borderColor: 'rgba(0, 106, 115, 1)',
                          shadowColor: '#006A73',
                          backgroundColor: '#fff',
                          shadowOffset: { width: 1, height: 1 },
                          shadowOpacity: 0.4,
                          shadowRadius: 20,
                          elevation: 5,
                        },
                      ],
                      text: [
                        fonts.size_16,
                        {
                          fontWeight: '100',
                        },
                      ],
                    }}
                  />
                ) : (
                  <TextInputField
                    key={'new-email'}
                    keyboardType={'email-address'}
                    onChangeText={(e: string) => {
                      setEmail(e);
                    }}
                    value={email}
                    customStyle={{
                      textContainer: [
                        borders.rounded_12,
                        gutters.paddingHorizontal_16,
                        {
                          borderWidth: 2,
                          borderColor: 'rgba(0, 106, 115, 1)',
                          shadowColor: '#006A73',
                          backgroundColor: '#fff',
                          shadowOffset: { width: 1, height: 1 },
                          shadowOpacity: 0.4,
                          shadowRadius: 20,
                          elevation: 5,
                        },
                      ],
                      text: [
                        fonts.size_16,
                        {
                          fontWeight: '100',
                        },
                      ],
                    }}
                  />
                )}
              </View>
            </View>
          </View>
          <View style={(layout.center, layout.fullWidth)}>
            <BaseButton
              onPress={() => {
                handleRecipientChange();
              }}
              width={layout.fullWidth}
              label={
                isMobileEdit
                  ? t('verify_number_action_label')
                  : t('verify_email_action_label')
              }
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

export default ChangeMobileNumberOrEmail;
