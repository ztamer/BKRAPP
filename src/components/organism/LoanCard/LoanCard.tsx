import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { TestIDs } from '@/enums/TestIDs';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { ArrowLineIcon } from '@/components/atoms/Icons';

interface LoanCardProps {
  loan: Loan;
  handleDetails: () => void;
}
const CARD_WIDTH = moderateScale(300);
const CARD_HEIGHT = moderateScale(175);
const LoanCard = ({ loan, handleDetails }: LoanCardProps) => {
  const { gutters, borders, fonts, backgrounds, layout } = useTheme();

  return (
    <TouchableOpacity
      testID={TestIDs.LOAN_CARD}
      style={[
        styles.container,
        layout.itemsCenter,
        gutters.marginHorizontal_20,
      ]}
      onPress={handleDetails}>
      <View
        style={[
          borders.rounded_24,
          gutters.paddingHorizontal_10,
          layout.colCenter,
          backgrounds.light,
          { width: moderateScale(300), height: moderateScale(160) },
        ]}>
        <BaseText variant={TextVariant.H2} weight={TextWeight.Bold}>
          {loan.loanType}
        </BaseText>
        <BaseText variant={TextVariant.M}>________________</BaseText>
        <BaseText variant={TextVariant.M}>
          Original Amount: {loan.originalAmount}
        </BaseText>
        <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
          {loan.status}
        </BaseText>
        <TouchableOpacity
          style={[layout.row, gutters.columnGap_5, gutters.marginTop_24]}
          onPress={handleDetails}>
          <BaseText variant={TextVariant.S} style={fonts.textUnderLine}>
            View required documents
          </BaseText>
          <ArrowLineIcon width={moderateScale(20)} />
        </TouchableOpacity>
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
