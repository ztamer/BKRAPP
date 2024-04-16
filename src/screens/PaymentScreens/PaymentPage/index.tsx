import React, { useEffect } from 'react';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText } from '@/components/atoms';
import { View } from 'react-native';

const PaymentPage = ({ route }: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const { sessionID } = route.params;
  useEffect(() => {
    console.log('sessionID-----', sessionID);
  }, [sessionID]);

  return (
    <View>
      <BaseText>No content</BaseText>
    </View>
  );
};

export default PaymentPage;
