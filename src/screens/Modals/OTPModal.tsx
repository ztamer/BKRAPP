import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Modals, Pages } from '@/enums/Pages';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTheme } from '@/theme';
import { ApplicationStackParamList } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import { BaseButton } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { BottomSheetContainer } from '@/components/template';
import { PINCodeInput } from '@/components/organism';
import { LoggerService } from '@platform/rise-frontend-core';

type OTPModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Modals.OTP_MODAL
>;
const EmptyViewComponent = () => <View />;
const OTPModal = () => {
  const { layout, common, gutters } = useTheme();
  const navigation = useNavigation<OTPModalNavigationProp>();
  const { t } = useTranslation(['login', 'common']);
  const handleButtonPress = () => {
    navigation.navigate(Pages.LOAN_VALIDATION_SCREEN, {
      requestedAmount: '3000000',
    });
  };
  const modalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (modalRef.current) {
      modalRef.current.close();
    }
  };
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.present();
    }
  }, [modalRef]);
  const handleFulfill = (code: string) => {
    LoggerService.log('pin code ===', code);
  };
  return (
    <BottomSheetContainer
      name={Modals.OTP_MODAL}
      backDropColor={'#F8F8F8'}
      ref={modalRef}
      handleComponent={EmptyViewComponent}
      enableDismissOnClose
      onDismiss={closeBottomSheet}
      snapPoints={['90%']}>
      <BottomSheetView
        style={[layout.colCenter, common.roundTopBox20, layout.flex_1]}>
        <PINCodeInput onFulfill={handleFulfill} isBottomSheet showTimer />
        <BaseButton
          onPress={handleButtonPress}
          label={t('common:Submit')}
          style={[gutters.marginVertical_80]}
          width={moderateScale(250)}
          height={moderateScale(48)}
        />
      </BottomSheetView>
    </BottomSheetContainer>
  );
};
export default OTPModal;
