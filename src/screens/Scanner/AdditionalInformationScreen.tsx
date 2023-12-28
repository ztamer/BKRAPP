import React, { useRef, useState } from 'react';
import { Text, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
} from '@/components/template';
import { FilePenIcon } from '@/theme/assets/svg';
import { moderateScale } from '@/helpers/dim';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { AccessoryRenderFunction } from '@/components/atoms/InputText/TextInput';
import { useTranslation } from 'react-i18next';
import { NewAddressModal } from '@/screens/Modals';

type AdditionalInformationScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.ADDITIONAL_INFORMATION_SCREEN
>;
const AdditionalInformationScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['scanner', 'common']);
  const navigation = useNavigation<AdditionalInformationScreenNavigationProp>();
  const [email, setEmail] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [maritalStatus, setMaritalStatus] = useState<string>('');
  const [employmentType, setEmploymentType] = useState<string>('');
  const [income, setIncome] = useState<string>('');
  const [dependents, setDependents] = useState<string>('');
  const updateAddressModalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (updateAddressModalRef.current) {
      updateAddressModalRef.current.close();
    }
  };
  const handleEmail = (val: string) => {
    setEmail(val);
  };
  const handleAddress = (val: string) => {
    setAddress(val);
  };

  const handleMaritalStatus = (val: string) => {
    setMaritalStatus(val);
  };

  const handleEmploymentType = (val: string) => {
    setEmploymentType(val);
  };

  const handleIncome = (val: string) => {
    setIncome(val);
  };

  const handleDependents = (val: string) => {
    setDependents(val);
  };

  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
  };
  const updateAddress: AccessoryRenderFunction = () => (
    <TouchableWithoutFeedback
      hitSlop={{ top: 20, bottom: 20, right: 20, left: 20 }}
      style={[layout.center, layout.itemsEnd, layout.z10]}
      onPress={() => updateAddressModalRef?.current?.present()}>
      <FilePenIcon />
    </TouchableWithoutFeedback>
  );
  return (
    <BuisnessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <View style={gutters.marginVertical_20}>
          <Text
            style={[
              fonts.size_24,
              fonts.bold,
              fonts.textLeft,
              fonts.textSecondary,
            ]}>
            Additional Personal information
          </Text>
          <Text style={fonts.dark}>
            Please verify the scanned information matches the front & Back of
            your ID.
          </Text>
        </View>

        <View style={[layout.fullWidth, gutters.rowGap_12]}>
          <TextInputField
            onChangeText={handleEmail}
            placeholder={'Email'}
            value={email}
          />
          <TextInputField
            onChangeText={handleAddress}
            placeholder={'Address on ID'}
            rightAccessory={updateAddress}
            value={address}
          />
          <TextInputField
            onChangeText={handleMaritalStatus}
            placeholder={'Marital Status'}
            value={maritalStatus}
          />
          <TextInputField
            onChangeText={handleEmploymentType}
            placeholder={'Employment Type'}
            value={employmentType}
          />
          <TextInputField
            onChangeText={handleIncome}
            placeholder={'Income'}
            value={income}
          />
          <View style={gutters.rowGap_5}>
            <Text style={[fonts.size_20, fonts.bold, fonts.dark]}>
              Dependents
            </Text>
            <Text style={fonts.dark}>How many people are in your care ?</Text>
            <Text style={fonts.dark}>
              (Grandparents, Parents, spouse, Children,...)
            </Text>

            <TextInputField
              onChangeText={handleDependents}
              placeholder={'Dependents'}
              value={dependents}
            />
          </View>
        </View>
        <BaseButton
          onPress={handleButtonPress}
          label={t('common:GetStarted')}
          style={[gutters.marginVertical_80]}
          width={moderateScale(250)}
          height={moderateScale(48)}
        />
      </View>
      <BottomSheetContainer
        name={Modals.ADD_NEW_ADDRESS_MODAL}
        ref={updateAddressModalRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={closeBottomSheet}
        snapPoints={['50%']}>
        <NewAddressModal />
      </BottomSheetContainer>
    </BuisnessProcessWrapper>
  );
};
export default AdditionalInformationScreen;
