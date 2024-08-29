import React from 'react';
import { SafeScreen } from '@/components/template';
import { useTranslation } from 'react-i18next';
import { BaseText } from '@/components/atoms';

export interface UserPersonalDataItem {
  key: string;
  label: string;
  value: string | number;
}

const PaymentCardsScreen = () => {
  const { t } = useTranslation(['profile', 'common']);

  return (
    <SafeScreen title={t('payment_cards')}>
      <BaseText>Under construction</BaseText>
    </SafeScreen>
  );
};

export default PaymentCardsScreen;
