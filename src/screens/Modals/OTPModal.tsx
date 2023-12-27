import React, { useEffect, useRef } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Modals } from '@/enums/Pages';
import PinCodeInput from '@/components/organism/PinCode/PinCodeInput';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTheme } from '@/theme';
import { ApplicationStackParamList } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import { Illustration } from '@/components/atoms';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';
import { useTranslation } from 'react-i18next';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
} from '../../components/template';
import BaseButton from '../../components/atoms/BaseButton/BaseButton';

type OTPModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Modals.OTP_MODAL
>;
const EmptyViewComponent = () => <View />;
const OTPModal = () => {
  const { fonts, layout, common, gutters } = useTheme();
  const navigation = useNavigation<OTPModalNavigationProp>();
  const { t } = useTranslation(['login', 'common']);
  const handleButtonPress = () => {
    navigation.navigate(Modals.PIN_CODE_MODAL);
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
  }, []);
  const handleFulfill = (code: string) => {
    console.log('pin code ===', code);
  };
  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      <BottomSheetContainer
        name={Modals.OTP_MODAL}
        ref={modalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={closeBottomSheet}
        snapPoints={['95%']}>
        <BottomSheetView
          style={[layout.colCenter, common.roundTopBox20, layout.flex_1]}>
          <View style={layout.colVCenter}>
            <Illustration
              name={IllustrationName.OTP}
              size={IllustrationSize.XL}
            />
            <Text
              style={[
                fonts.size_24,
                fonts.bold,
                fonts.dark,
                gutters.marginVertical_16,
              ]}>
              {t('OTPScreen.phone_verification_title')}
            </Text>
            <Text style={fonts.dark}>{t('OTPScreen.otp_description')}</Text>
            <Text style={[fonts.dark, fonts.bold]}> +20 10 1234 5678</Text>
          </View>
          <PinCodeInput onFulfill={handleFulfill} isBottomSheet />
          <BaseButton
            onPress={handleButtonPress}
            label={t('common:Submit')}
            style={[gutters.marginVertical_80]}
            width={moderateScale(250)}
            height={moderateScale(48)}
          />
        </BottomSheetView>
      </BottomSheetContainer>
    </BuisnessProcessWrapper>
  );
};
export default OTPModal;
