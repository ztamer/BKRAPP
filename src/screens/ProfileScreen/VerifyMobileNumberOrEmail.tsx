import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { PINCodeInput } from '@/components/organism';
import { useTranslation } from 'react-i18next';
import { LoggerService } from '@platform/rise-frontend-core';

const VerifyMobileNumberOrEmail = ({
  route,
}: ApplicationScreenProps<Pages.VERIFY_MOBILE_OR_EMAIL>) => {
  const { gutters, layout, fonts, images } = useTheme();
  const { mobileNumber, isMobileEdit, email } = route.params;
  const otpModalRef = useRef<BottomSheetModal>(null);
  const { t } = useTranslation(['login']);

  useEffect(() => {
    if (otpModalRef) {
      otpModalRef?.current?.present();
    }
  }, [otpModalRef]);
  const handleFulfill = (code: string) => {
    LoggerService.log('pin code ===', code);
  };
  return (
    <SafeScreen
      title={isMobileEdit ? 'Verify mobile number' : 'Check your email'}
      displayBackIcon>
      <View
        style={[
          gutters.marginVertical_16,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <View style={[gutters.rowGap_14, gutters.marginLeft_90]}>
          <ImageVariant source={images.otp.illustration} />
          <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
            {t('OTPScreen.CheckSMS')}
          </BaseText>
        </View>

        <BaseText variant={TextVariant.M} textAlign={'center'}>
          {isMobileEdit ? (
            <>
              We’ve sent you a message with an OTP to your number
              <BaseText
                style={[gutters.marginTop_5]}
                variant={TextVariant.M}
                weight={TextWeight.Bold}>
                +20 {mobileNumber ?? ''}
              </BaseText>
            </>
          ) : (
            <>
              We’ve sent you a message with an OTP to your email address
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {email ?? ''}
              </BaseText>
            </>
          )}
        </BaseText>
        <BaseText variant={TextVariant.M} textAlign={'center'}>
          {isMobileEdit ? (
            <>
              Incorrect phone number?{' '}
              <BaseText
                style={[
                  fonts.textUnderLine,
                  fonts.primary,
                  gutters.marginLeft_5,
                ]}
                weight={TextWeight.Bold}
                variant={TextVariant.M}>
                Change Number
              </BaseText>
            </>
          ) : (
            <>
              Incorrect email address?{' '}
              <BaseText variant={TextVariant.M}>Change Email</BaseText>
            </>
          )}
        </BaseText>
        <BaseText variant={TextVariant.M} textAlign={'center'}>
          Enter code
        </BaseText>
      </View>
      <PINCodeInput onFulfill={handleFulfill} showTimer />
    </SafeScreen>
  );
};

export default VerifyMobileNumberOrEmail;
