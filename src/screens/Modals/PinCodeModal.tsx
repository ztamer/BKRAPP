import { View, Text } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
} from '@/components/template';
import { Modals, Pages } from '@/enums/Pages';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import PinCodeInput from '@/components/organism/PinCode/PinCodeInput';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { BaseButton, Illustration } from '@/components/atoms';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';

type PINModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Modals.PIN_CODE_MODAL
>;
const EmptyViewComponent = () => <View />;
const PinCodeModal = () => {
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<PINModalNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Pages.SCANNER_SCREEN);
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
        name={Modals.PIN_CODE_MODAL}
        ref={modalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={closeBottomSheet}
        snapPoints={['95%']}>
        <BottomSheetView style={[layout.colCenter, layout.flex_1]}>
          <View>
            <Illustration
              name={IllustrationName.PASS_CODE}
              size={IllustrationSize.XL}
            />
            <Text
              style={[
                fonts.size_24,
                fonts.bold,
                fonts.dark,
                fonts.alignCenter,
              ]}>
              Add passcode
            </Text>
            <Text
              style={[
                fonts.dark,
                fonts.alignCenter,
                fonts.size_14,
                gutters.marginHorizontal_24,
                gutters.marginVertical_12,
              ]}>
              You will use this code in case of reopen the app instead of OTP,
              next times.
            </Text>
          </View>
          <PinCodeInput
            onFulfill={handleFulfill}
            isBottomSheet
            showTimer={false}
          />
          <BaseButton
            onPress={handleButtonPress}
            label={'done'}
            style={[gutters.marginVertical_80]}
            width={moderateScale(250)}
            height={moderateScale(48)}
          />
        </BottomSheetView>
      </BottomSheetContainer>
    </BuisnessProcessWrapper>
  );
};

export default PinCodeModal;
