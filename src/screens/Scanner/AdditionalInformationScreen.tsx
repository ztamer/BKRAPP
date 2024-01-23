import React, { useEffect, useRef, useState } from 'react';
import { Text, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  BuisnessProcessWrapper,
  TaskScreen,
} from '@/components/template';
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
import { EditIcon } from '@/components/atoms/Icons';
import { Workflows } from '@/enums/Workflows';
import { useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { getValifyUserObjectSelector } from '@/store/localStore/valifyStore/selectors';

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
  const OCRData = useSelector(getValifyUserObjectSelector);
  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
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

  useEffect(() => {
    console.log('task ___', task);
  }, [task]);

  useEffect(() => {
    console.log('OCRData ___', OCRData);
  }, [OCRData]);
  const updateAddress: AccessoryRenderFunction = () => (
    <TouchableWithoutFeedback
      hitSlop={{ top: 20, bottom: 20, right: 20, left: 20 }}
      style={[layout.center, layout.itemsEnd, layout.z10]}
      onPress={() => updateAddressModalRef?.current?.present()}>
      <EditIcon
        fill={'#BFC6CC'}
        width={moderateScale(24)}
        height={moderateScale(24)}
      />
    </TouchableWithoutFeedback>
  );
  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <View style={gutters.marginVertical_20}>
          <Text
            style={[
              fonts.size_24,
              fonts.bold,
              fonts.textLeft,
              fonts.textSecondary,
            ]}>
            {t('AdditionalInformation.title')}
          </Text>
          <Text style={fonts.dark}>
            {t('AdditionalInformation.description')}
          </Text>
        </View>

        {task && (
          <TaskScreen
            taskName={Workflows.FAB_ONBOARDING_WORKFLOW}
            task={task}
            isLoading={false}
            clear={() => {
              console.log('clear');
            }}
            title={t('AdditionalInformation.title')}
            titleStyle={[
              fonts.size_24,
              fonts.bold,
              fonts.textLeft,
              fonts.textSecondary,
            ]}
            subTitle={t('AdditionalInformation.description')}
            subTitleStyle={[fonts.dark]}
          />
        )}
        <View style={[layout.fullWidth, gutters.rowGap_12]}>
          <TextInputField
            onChangeText={handleEmail}
            placeholder={t('AdditionalInformation.Email')}
            value={email}
          />
          <TextInputField
            onChangeText={handleAddress}
            placeholder={t('AdditionalInformation.IdAddress')}
            rightAccessory={updateAddress}
            value={address}
          />
          <TextInputField
            onChangeText={handleMaritalStatus}
            placeholder={t('AdditionalInformation.status')}
            value={maritalStatus}
          />
          <TextInputField
            onChangeText={handleEmploymentType}
            placeholder={t('AdditionalInformation.Employment')}
            value={employmentType}
          />
          <TextInputField
            onChangeText={handleIncome}
            placeholder={t('AdditionalInformation.income')}
            value={income}
          />
          <View style={gutters.rowGap_5}>
            <Text style={[fonts.size_20, fonts.bold, fonts.dark]}>
              {t('AdditionalInformation.dependentsTitle')}
            </Text>
            <Text style={fonts.dark}>
              {t('AdditionalInformation.dependentsSubTitle1')}
            </Text>
            <Text style={fonts.dark}>
              {t('AdditionalInformation.dependentsSubTitle2')}
            </Text>

            <TextInputField
              onChangeText={handleDependents}
              placeholder={t('AdditionalInformation.dependentsTitle')}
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
