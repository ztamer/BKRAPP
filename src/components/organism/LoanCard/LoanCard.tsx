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
  cardHeight?: number;
}
const CARD_WIDTH = moderateScale(300);
const CARD_HEIGHT = moderateScale(175);
const LoanCard = ({ loan, handleDetails, cardHeight }: LoanCardProps) => {
  const { gutters, borders, backgrounds, layout } = useTheme();

  return (
    <TouchableOpacity
      testID={TestIDs.LOAN_CARD}
      style={[
        styles.container,
        layout.itemsStart,
        gutters.marginHorizontal_20,
        { height: cardHeight ?? CARD_HEIGHT },
      ]}
      onPress={handleDetails}>
      <View
        style={[
          borders.rounded_24,
          gutters.padding_14,
          backgrounds.primaryLight400,
          gutters.rowGap_12,
          { width: moderateScale(320), height: moderateScale(170) },
        ]}>
        <BaseText variant={TextVariant.H2} weight={TextWeight.Bold}>
          {loan.status === 'PRE_APPROVED'
            ? 'Pending approval'
            : 'Your loan is approved!'}
        </BaseText>
        {loan.status === 'PRE_APPROVED' ? (
          <BaseText variant={TextVariant.M}>
            Your documents to enhance your loan amount are well received and
            under review.
          </BaseText>
        ) : (
          <BaseText variant={TextVariant.M}>
            Your approved loan amount has been enhanced to
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              {' '}
              {loan.originalAmount ?? 'EGP 70,000'}{' '}
            </BaseText>
            . Please visit the nearest FAB branch within 30 days with the
            required documents
          </BaseText>
        )}
        <TouchableOpacity
          style={[layout.row, gutters.columnGap_5, layout.justifyStart]}
          onPress={handleDetails}>
          <BaseText
            variant={TextVariant.H2}
            color={'primary'}
            weight={TextWeight.Bold}
            textAlign={'left'}>
            {loan.status === 'PRE_APPROVED'
              ? 'Loan request details'
              : 'View required documents'}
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
  },
});

export default LoanCard;
