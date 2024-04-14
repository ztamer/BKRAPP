import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { OTPModal } from '@/screens/Modals';

const VerifyMobileNumber = ({
  route,
}: UserProfileScreenProps<Pages.VERIFY_MOBILE_NUMBER>) => {
  const { gutters, layout, common } = useTheme();
  const { mobileNumber } = route.params;
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const displayModal = () => {
    setShowModal(true);
  };
  useEffect(() => {
    displayModal();
  }, []);
  return (
    <SafeScreen title={'Verify mobile number'} displayBackIcon>
      {showModal && <OTPModal />}
      <View
        style={[
          gutters.marginVertical_16,
          common.width90,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          We’ve sent you a message with an OTP to your number +20 {mobileNumber}{' '}
          to verify it
        </BaseText>
        <View style={[layout.row, gutters.columnGap_14]} />
      </View>
    </SafeScreen>
  );
};

export default VerifyMobileNumber;
