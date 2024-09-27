import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useMemo, useRef } from 'react';
import { formatCurrency } from '@/helpers/utils';
import { useSelector } from 'react-redux';
import {
  getCalculatorSelector,
  getLoanRequestSelector,
} from '@/store/localStore/loanStore/selectors';
import { moderateScale } from '@/helpers/dim';
import { InfoIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BaseText } from '@/components/atoms';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';

export default function LoanDetailsItem() {
  const loanRequest = useSelector(getLoanRequestSelector);
  const calculatorConfigSelecor = useSelector(getCalculatorSelector);
  const TotalAmountModalRef = useRef<BottomSheetModal>(null);
  const infoModalRef = useRef<BottomSheetModal>(null);
  const { layout, gutters, fonts } = useTheme();
  const { t } = useTranslation();

  const amountApplied: number = loanRequest?.principalApprovedAmount ?? 0;
  const adminFeesAmount: number = loanRequest?.adminFeesAmount ?? 0;
  const tenorApplied: number = loanRequest?.term ?? 0;
  const expectedInstallment: number = loanRequest?.installmentAmount ?? 0;
  const interestRate: number = loanRequest?.interestRate ?? 0;

  const fee = useMemo(
    () =>
      calculatorConfigSelecor?.factors.filter(
        factor => factor?.name === 'FEES_PERCENTAGE',
      )?.[0]?.value,
    [calculatorConfigSelecor?.factors],
  );
  const parsedFee = useMemo(() => {
    if (fee) {
      return (Number.parseFloat(fee as string) * 100).toString();
    }
    return '0';
  }, [fee]);
  const handleTotalAmountInfo = () => {
    TotalAmountModalRef?.current?.present();
  };
  const handleIntersetRate = () => {
    infoModalRef?.current?.present();
  };
  return (
    <View style={styles.container}>
      <View style={styles.headerDetails}>
        <Text style={styles.headerText}>Loan details</Text>
      </View>

      <View style={styles.details}>
        <View style={styles.row}>
          <Text style={styles.labelDetails}>Requested loan amount</Text>
          <Text style={styles.value}>
            {formatCurrency(amountApplied, true)} EGP
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.labelDetails}>Admin fee ({parsedFee}%)</Text>
          <Text style={styles.value}>
            {formatCurrency(adminFeesAmount, true)} EGP
          </Text>
        </View>

        <View style={styles.row}>
          <View style={[layout.row, gutters.columnGap_5]}>
            <Text style={styles.labelDetails}>Total loan amount</Text>
            <TouchableOpacity
              onPress={() => {
                handleTotalAmountInfo();
              }}
              style={{ alignSelf: 'center' }}>
              <InfoIcon height={15} width={15} />
            </TouchableOpacity>
          </View>
          <Text style={styles.valueDetails}>
            {formatCurrency(adminFeesAmount + amountApplied, true)} EGP
          </Text>
        </View>

        <View style={styles.row}>
          <View style={[layout.row, gutters.columnGap_5]}>
            <Text style={styles.labelDetails}>Interest rate</Text>
            <TouchableOpacity
              onPress={() => {
                handleIntersetRate();
              }}
              style={{ alignSelf: 'center' }}>
              <InfoIcon height={15} width={15} />
            </TouchableOpacity>
          </View>
          <Text style={styles.valueDetails}>
            {(interestRate * 100).toFixed(0)}%
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.labelDetails}>Loan duration</Text>
          <Text style={styles.valueDetails}>{tenorApplied} months</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Monthly installment</Text>
          <Text style={styles.valueDetails}>
            {formatCurrency(expectedInstallment, true)} EGP
          </Text>
        </View>
      </View>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={infoModalRef}
        enableDismissOnClose
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        backDropColor={'black'}
        onDismiss={() => {}}
        snapPoints={['50%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Indicative_Interest_Rate')}
          isLoading={false}
          handleClose={() => infoModalRef?.current?.close()}>
          <View style={gutters.marginHorizontal_16}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              The actual interest rate for your loan will be determined at the
              time of loan booking, depending on your profile.{'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              This rate is applied to the total loan amount, including the
              desired disbursed amount and the 2.5% admin fee.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={TotalAmountModalRef}
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        enableDismissOnClose
        backDropColor={'black'}
        onDismiss={() => {}}
        snapPoints={['50%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Total_Amount')}
          isLoading={false}
          handleClose={() => TotalAmountModalRef?.current?.close()}>
          <View style={gutters.marginHorizontal_16}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              This is the amount adjusted to cover both your desired disbursed
              amount and the{' '}
              <Text style={[fonts.bold, { color: 'black' }]}>{parsedFee}%</Text>{' '}
              admin fee.
              {'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              For example, if you need EGP 10,000 disbursed to you, your total
              loan amount is adjusted to approximately EGP 10,256.41. After the
              2.5% fee (EGP 256.41) is deducted, you will receive a disbursed
              amount of EGP 10,000.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(10),
    flexDirection: 'column',
    gap: moderateScale(15),
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    color: '#005F6A',
    fontWeight: 'bold',
    marginRight: 5,
  },
  details: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelDetails: {
    color: '#666',
    fontSize: 16,
  },
  valueDetails: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});
