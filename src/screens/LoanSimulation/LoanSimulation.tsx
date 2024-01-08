import React, { useEffect, useRef, useState } from 'react';
import {
  InteractionManager,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { AccessoryRenderFunction } from '@/components/atoms/InputText/TextInput';
import { useTranslation } from 'react-i18next';
import { EditIcon } from '@/components/atoms/Icons';
import { Slider } from '@/components/organism';
import { CURRENCY } from '@/enums/Currencies';
import { AcademicLevel } from '@/__mocks__/simulator';
import { toNumber } from 'lodash';
import { TextInput } from 'react-native-gesture-handler';

type LoanSimulationScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.LOAN_SIMULATION_SCREEN
>;
const LoanSimulationScreen = () => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['loan']);
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('300.000'),
  );
  const [monthlyRate, setMonthlyRate] = useState<number>(0);
  const [tenur, setTenur] = useState<number>(5);
  const [interestRate] = useState<number>(20); // to be dynamic value
  const navigation = useNavigation<LoanSimulationScreenNavigationProp>();
  const route = useRoute();
  const handleButtonPress = () => {
    navigation.navigate(Modals.OTP_MODAL);
  };
  const ref = useRef<TextInput>(null);
  const handleUpdateAmount = (val: string) => {
    setRequestedAmount(toNumber(val));
  };
  const levelDetails: AcademicLevel = (route.params
    ?.academicLevel as AcademicLevel) || {
    id: 3,
    subLevelTitle: 'KG3',
    fees: '300.000',
  };
  useEffect(() => {
    if (levelDetails) {
      setRequestedAmount(toNumber(levelDetails?.fees));
      setMonthlyRate(requestedAmount / tenur);
    }
  }, [levelDetails]);
  useEffect(() => {
    if (levelDetails) {
      const paidAmount =
        requestedAmount + (requestedAmount * interestRate) / 100;
      setMonthlyRate(paidAmount / tenur);
    }
  }, [tenur]);
  const updateRequestedAmount: AccessoryRenderFunction = () => (
    <TouchableWithoutFeedback
      hitSlop={{ top: 20, bottom: 20, right: 20, left: 20 }}
      style={[layout.center, layout.itemsEnd, layout.z10]}
      onPress={() => {
        void InteractionManager.runAfterInteractions(() => {
          ref?.current?.focus();
        });
      }}>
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
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>
          {t('SimulatorScreen.Title')}
        </Text>
        <Text style={fonts.dark}>{t('SimulatorScreen.Subtitle')}</Text>
        <View style={[gutters.marginVertical_40, gutters.rowGap_32]}>
          <View>
            <Text
              style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
              {t('SimulatorScreen.Cost_Label')}
              {levelDetails?.subLevelTitle}
            </Text>
            <TextInputField
              ref={ref}
              onChangeText={handleUpdateAmount}
              placeholder={'Requested Amount'}
              rightAccessory={updateRequestedAmount}
              value={`${requestedAmount.toString()} ${CURRENCY.EGP}`}
            />
          </View>
          <View>
            <Text
              style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
              {t('SimulatorScreen.Tenure_Label')}
            </Text>
            <Slider
              initialValue={tenur}
              max={12}
              min={1}
              onChange={newVal => setTenur(newVal.value)}
            />
          </View>
        </View>

        <View style={[layout.center, gutters.rowGap_24]}>
          <Text style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
            {t('SimulatorScreen.Interest_Rate')}
            <Text style={fonts.size_20}>{interestRate}%</Text>
          </Text>
          <Text style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
            {t('SimulatorScreen.Monthly_Rate')}
          </Text>
          <Text style={[fonts.dark, fonts.size_32, fonts.bold, fonts.textLeft]}>
            {`${monthlyRate} ${CURRENCY.EGP}`}
          </Text>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={t('SimulatorScreen.Apply_BTN')}
        style={[gutters.marginVertical_80]}
        width={moderateScale(150)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default LoanSimulationScreen;
