import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Dim } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { TestIDs } from '@/enums/TestIDs';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { ArrowLineIcon, CheckRoundedIcon } from '@/components/atoms/Icons';
import { isIOS } from '@/helpers/utils';

interface LoanCardProps {
  loan: Loan;
  handleDetails: () => void;
  cardHeight?: number;
}
const CARD_HEIGHT = Dim.getDimension(175);
const LoanCard = ({ loan, handleDetails, cardHeight }: LoanCardProps) => {
  const { gutters, borders, backgrounds, layout } = useTheme();

  return (
    <TouchableOpacity
      testID={TestIDs.LOAN_CARD}
      style={[
        layout.fullWidth,
        isIOS && gutters.marginBottom_80,

        { height: cardHeight ?? CARD_HEIGHT },
      ]}
      onPress={handleDetails}>
      <View
        style={[
          borders.rounded_24,
          gutters.padding_14,
          backgrounds.primaryLight400,

          gutters.rowGap_10,
          { height: Dim.getDimension(200) },
        ]}>
        <View style={[layout.rowHCenter, gutters.columnGap_5]}>
          <CheckRoundedIcon width={Dim.getDimension(20)} />
          <BaseText variant={TextVariant.H3}>
            {loan.status === 'PRE_APPROVED'
              ? 'Pending approval'
              : 'Your loan is approved!'}
          </BaseText>
        </View>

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
            variant={TextVariant.H3}
            color={'primary'}
            textAlign={'left'}>
            {loan.status === 'PRE_APPROVED'
              ? 'Loan request details'
              : 'View required documents'}
          </BaseText>
          <ArrowLineIcon
            width={Dim.getDimension(20)}
            fill={backgrounds.primary.backgroundColor}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default LoanCard;
