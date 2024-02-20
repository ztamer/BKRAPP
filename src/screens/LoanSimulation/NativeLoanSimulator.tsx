import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { TextInputField } from '@/components/atoms';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { Slider } from '@/components/organism';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { LoanScreenProps } from '@/types/navigation';
import { CommonActions } from '@react-navigation/native';

const NativeLoanSimulator = ({
  navigation,
}: LoanScreenProps<Pages.NATIVE_LOAN_SIMULATION_SCREEN>) => {
  const { fonts, layout, gutters } = useTheme();
  const { t } = useTranslation(['loan']);
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('300.000'),
  );
  // eslint-disable-next-line @typescript-eslint/naming-convention,@typescript-eslint/no-unused-vars
  const [monthlyRate, _setMonthlyRate] = useState<number>(0);
  const [tenur, setTenur] = useState<number>(3);
  const [interestRate] = useState<number>(20); // to be dynamic value
  const formatNumberWith3Decimals = (amount: number) => {
    const formattedNumber = amount.toFixed(3);
    return formattedNumber.replace(/\.?0+$/, ''); // Remove trailing zeros
  };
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
    <BuisnessProcessWrapper showLanguageButton={false}>
      <>
        <View style={[layout.colVCenter, layout.fullWidth]}>
          <Text style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
            Loan Amount
          </Text>
          <TextInputField
            keyboardType={'numeric'}
            onChangeText={handleUpdateAmount}
            placeholder={'Requested Amount'}
            value={`${requestedAmount.toString()} ${CURRENCY.EGP}`}
          />
          <View>
            <Text
              style={[fonts.dark, fonts.size_18, fonts.bold, fonts.textLeft]}>
              {t('SimulatorScreen.Tenure_Label')}
            </Text>
            <Slider
              initialValue={tenur}
              max={12}
              min={3}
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
            {`${formatNumberWith3Decimals(monthlyRate)} ${CURRENCY.EGP}`}
          </Text>
        </View>
        <BaseButton
          onPress={backToHome}
          label={t('SimulatorScreen.Apply_BTN')}
          style={[gutters.marginVertical_80]}
          width={moderateScale(150)}
          height={moderateScale(48)}
        />
      </>
    </BuisnessProcessWrapper>
  );
};
export default NativeLoanSimulator;
