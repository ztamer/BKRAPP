import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { PINCodeInput } from '@/components/organism';

const VerifyMobileNumberOrEmail = ({
  route,
}: UserProfileScreenProps<Pages.VERIFY_MOBILE_OR_EMAIL>) => {
  const { gutters, layout, common } = useTheme();
  const { mobileNumber, isMobileEdit, email } = route.params;
  const otpModalRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    if (otpModalRef) {
      otpModalRef?.current?.present();
    }
  }, [otpModalRef]);
  const handleFulfill = (code: string) => {
    console.log('pin code ===', code);
  };
  return (
    <SafeScreen
      title={isMobileEdit ? 'Verify mobile number' : 'Check your email'}
      displayBackIcon>
      <View
        style={[
          gutters.marginVertical_16,
          common.width90,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          {isMobileEdit
            ? `We’ve sent you a message with an OTP to your number +20 ${
                mobileNumber ?? ''
              } to verify it`
            : `We’ve sent you a message with an OTP to your email ${
                email ?? ''
              }`}
        </BaseText>
      </View>
      <PINCodeInput onFulfill={handleFulfill} showTimer />
    </SafeScreen>
  );
};

export default VerifyMobileNumberOrEmail;
