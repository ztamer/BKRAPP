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
import BaseButton from '../../components/atoms/BaseButton/BaseButton';
import ImageVariant from '../../components/atoms/ImageVariant/ImageVariant';

type PINModalNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Modals.PIN_CODE_MODAL
>;
const EmptyViewComponent = () => <View />;
const PinCodeModal = () => {
  const { fonts, layout, common, gutters, images } = useTheme();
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
    <BuisnessProcessWrapper>
      <BottomSheetContainer
        name={Modals.PIN_CODE_MODAL}
        ref={modalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={closeBottomSheet}
        snapPoints={['95%']}>
        <BottomSheetView
          style={[layout.colCenter, common.roundTopBox20, layout.flex_1]}>
          <View style={layout.colVCenter}>
            <ImageVariant
              source={images.otp.passcode_illustration}
              height={moderateScale(249)}
              width={moderateScale(349)}
              style={layout.itemsCenter}
            />
            <Text
              style={[
                fonts.size_24,
                fonts.bold,
                fonts.dark,
                gutters.marginVertical_16,
              ]}>
              Phone Verification
            </Text>
            <Text style={fonts.dark}>
              We Will send you a one time password on this
            </Text>
            <Text style={[fonts.dark, fonts.bold]}>
              Mobile Number +20 10 1234 5678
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
