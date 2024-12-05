import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import moment from 'moment-timezone';
import React from 'react';
import { View } from 'react-native';
import InstallmentPaymentCardType from './InstallmentPaymentCardType';
import { useTranslation } from 'react-i18next';

interface InstallmentHistoryItemProps {
  paymentDate: string;
  amountPaid: number;
  index: number;
  channel?: string;
}

const InstallmentHistoryItem = (props: InstallmentHistoryItemProps) => {
  const { amountPaid, paymentDate, index, channel } = props;
  const { layout } = useTheme();
  const { t } = useTranslation('common');
  return (
    <View style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
      <View>
        <BaseText variant={TextVariant.M}>
          {t('PARTIAL_PAYMENT', { index })}
        </BaseText>
        <BaseText variant={TextVariant.M} color={'gray500'}>
          {moment(paymentDate).format('DD MMM YYYY')}
        </BaseText>
      </View>
      <InstallmentPaymentCardType
        amountPaid={amountPaid}
        cardType={channel === 'FAWRY' ? 'fawriLogo' : 'masterCard'}
      />
    </View>
  );
};

export default InstallmentHistoryItem;
