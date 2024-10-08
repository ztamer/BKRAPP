import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import moment from 'moment-timezone';
import React from 'react';
import { View } from 'react-native';
import InstallmentPaymentCardType from './InstallmentPaymentCardType';

interface InstallmentHistoryItemProps {
  paymentDate: string;
  amountPaid: number;
  index: number;
}

const InstallmentHistoryItem = (props: InstallmentHistoryItemProps) => {
  const { amountPaid, paymentDate, index } = props;
  const { layout } = useTheme();
  return (
    <View style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
      <View>
        <BaseText variant={TextVariant.M}>Partial payment #{index}</BaseText>
        <BaseText variant={TextVariant.M} color={'gray500'}>
          {moment(paymentDate).format('DD MMM YYYY')}
        </BaseText>
      </View>
      <InstallmentPaymentCardType
        amountPaid={amountPaid}
        cardType={'masterCard'}
      />
    </View>
  );
};

export default InstallmentHistoryItem;
