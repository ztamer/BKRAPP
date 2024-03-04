import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { TextInputField } from '@/components/atoms';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { Slider } from '@/components/organism';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { LoanSimulatorScreenProps } from '@/types/navigation';
import { CommonActions } from '@react-navigation/native';
import { Period } from '@/enums/TimeZoneUnit';
import SafeScreen from '../../components/template/SafeScreen/SafeScreen';

const NativeLoanSimulator = ({
  navigation,
}: LoanSimulatorScreenProps<Pages.NATIVE_LOAN_SIMULATION_SCREEN>) => {
  const { fonts, layout, gutters, borders } = useTheme();
  const { t } = useTranslation(['loan']);
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('100.000'),
  );
  const [monthlyRate, setMonthlyRate] = useState<number>(0);
  const [tenur, setTenur] = useState<number>(3);
  const [interestRate] = useState<number>(12);
  const formatNumberWith3Decimals = (amount: number) => {
    const formattedNumber = amount.toFixed(3);
    return formattedNumber.replace(/\.?0+$/, ''); // Remove trailing zeros
  };
  useEffect(() => {
    if (requestedAmount && tenur) {
      const paidAmount =
        requestedAmount + (requestedAmount * interestRate) / 100;
      setMonthlyRate(paidAmount / tenur);
    }
  }, [requestedAmount, tenur]);
  const handleUpdateAmount = (val: string) => {
    const amount = parseFloat(val); // Use parseFloat for proper conversion
    setRequestedAmount(amount);
  };
  const backToHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };
  return (
    <SafeScreen title={'Loan Calculator'}>
      <View style={[layout.fullWidth, gutters.rowGap_24]}>
        <View>
          <Text
            style={[
              fonts.dark,
              fonts.size_18,
              fonts.textLeft,
              gutters.marginVertical_10,
            ]}>
            {t('SimulatorScreen.Loan_Amount')}
          </Text>
          <TextInputField
            keyboardType={'numeric'}
            onChangeText={handleUpdateAmount}
            placeholder={'Requested Amount'}
            value={`${requestedAmount.toString()} ${CURRENCY.EGP}`}
          />
        </View>

        <View>
          <Text
            style={[
              fonts.dark,
              fonts.size_18,
              fonts.textLeft,
              gutters.marginVertical_10,
            ]}>
            {t('SimulatorScreen.Tenure_Label')}
          </Text>
          <Slider
            initialValue={tenur}
            max={12}
            min={3}
            width={moderateScale(330)}
            label={Period.MONTH}
            displayInterval
            onChange={newVal => setTenur(newVal.value)}
          />
        </View>
      </View>

      <View
        style={[layout.row, gutters.columnGap_80, gutters.marginVertical_40]}>
        <Text style={[fonts.size_14, fonts.textLeft, gutters.marginRight_40]}>
          {t('SimulatorScreen.Indicative_Interest_Rate')}
        </Text>
        <Text style={[fonts.size_16, fonts.textDark, gutters.marginLeft_40]}>
          {interestRate}%
        </Text>
      </View>
      <View style={[layout.center, gutters.rowGap_24]}>
        <Text style={[fonts.dark, fonts.size_18, fonts.textLeft]}>
          {t('SimulatorScreen.Monthly_Rate')}
        </Text>
        <Text style={[fonts.dark, fonts.size_24, fonts.bold, fonts.textLeft]}>
          {`${formatNumberWith3Decimals(monthlyRate)} ${CURRENCY.EGP}`}
        </Text>
      </View>
      <BaseButton
        onPress={backToHome}
        label={t('SimulatorScreen.Apply_BTN')}
        style={[gutters.marginVertical_40, borders.rounded_18]}
        width={moderateScale(320)}
        height={moderateScale(48)}
      />
      <Text style={[fonts.size_14, fonts.alignCenter]}>
        {t('SimulatorScreen.description')}
      </Text>
    </SafeScreen>
  );
};
export default NativeLoanSimulator;
