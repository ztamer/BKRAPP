import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import React from 'react';
import { View } from 'react-native';
import InstallmentPaymentCardType from './InstallmentPaymentCardType';
import { useTranslation } from 'react-i18next';
import { formatDateWithLocale } from '@/helpers/date-utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { LoanPaymentStatus } from '@/store/localStore/loanStore/types';

interface InstallmentHistoryItemProps {
  paymentDate: string;
  amountPaid: number;
  index: number;
  channel?: string;
  paymentStatus?: string;
}

const InstallmentHistoryItem = (props: InstallmentHistoryItemProps) => {
  const { amountPaid, paymentDate, index, channel, paymentStatus } = props;

  const { layout } = useTheme();
  const { t } = useTranslation('common');
  const { isRTL } = useLanguageOrientation();

  const isPartialyPaid =
    paymentStatus === LoanPaymentStatus?.FULLY_PAID && index !== 1;

  return (
    <View style={[layout.rowHCenter, layout.fullWidth, layout.justifyBetween]}>
      <View>
        <BaseText variant={TextVariant.M}>
          {paymentStatus === LoanPaymentStatus?.FULLY_PAID && !isPartialyPaid
            ? t('FULLY_PAID')
            : t('PARTIAL_PAYMENT', { index })}
        </BaseText>
        <BaseText variant={TextVariant.M} color={'gray500'}>
          {formatDateWithLocale(paymentDate, isRTL)}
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
