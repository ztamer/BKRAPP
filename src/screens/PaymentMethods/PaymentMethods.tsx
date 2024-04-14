import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const PaymentMethodsScreen =
  ({}: UserProfileScreenProps<Pages.PAYMENT_METHODS>) => {
    const { layout } = useTheme();

    return (
      <SafeScreen title={'Payment methods'} displayBackIcon>
        <View style={[layout.colVCenter]} />
      </SafeScreen>
    );
  };

export default PaymentMethodsScreen;
