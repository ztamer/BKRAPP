import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { formatCurrency } from '@/helpers/utils';
import { useSelector } from 'react-redux';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { moderateScale } from '@/helpers/dim';
import { InfoIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';

export default function LoanDetailsItem({
  handleTotalAmountInfo,
  handleIntersetRate,
  interestRatePercentage,
}: {
  handleTotalAmountInfo: () => void;
  handleIntersetRate: () => void;
  interestRatePercentage: string;
}) {
  const loanRequest = useSelector(getLoanRequestSelector);

  const amountApplied: number = loanRequest?.principalApprovedAmount ?? 0;
  const adminFeesAmount: number = loanRequest?.adminFeesAmount ?? 0;
  const tenorApplied: number = loanRequest?.term ?? 0;
  const expectedInstallment: number = loanRequest?.installmentAmount ?? 0;
  const interestRate: number = loanRequest?.interestRate ?? 0;

  const { layout, gutters } = useTheme();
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
          <Text style={styles.labelDetails}>
            Admin fee ({interestRatePercentage}%)
          </Text>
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
