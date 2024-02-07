import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { TestIDs } from '@/enums/TestIDs';

interface LoanCardProps {
  loan: Loan;
  handleDetails: () => void;
}
const CARD_WIDTH = moderateScale(170);
const CARD_HEIGHT = moderateScale(165);
const LoanCard = ({ loan, handleDetails }: LoanCardProps) => {
  const { fonts, gutters, common, borders, backgrounds, layout } = useTheme();

  return (
    <TouchableOpacity
      testID={TestIDs.LOAN_CARD}
      style={[
        styles.container,
        layout.itemsCenter,
        gutters.paddingHorizontal_10,
      ]}
      onPress={handleDetails}>
      <View
        style={[
          borders.rounded_24,
          common.shadowSecondary,
          gutters.paddingHorizontal_10,
          layout.colCenter,
          { width: moderateScale(155), height: moderateScale(160) },
        ]}>
        <Text style={[fonts.bold]}>{loan.loanType}</Text>
        <Text style={[fonts.bold]}>________________</Text>
        <Text>Original Amount: {loan.originalAmount}</Text>
        <Text
          style={[
            backgrounds.primary,
            borders.rounded_16,
            fonts.textLight,
            fonts.size_12,
            layout.center,
            gutters.marginTop_5,
            gutters.paddingVertical_5,
            gutters.paddingHorizontal_10,
            { width: moderateScale(100), height: moderateScale(25) },
          ]}>
          {loan.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
});

export default LoanCard;
