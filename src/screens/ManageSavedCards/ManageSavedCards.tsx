import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const ManageSavedCards =
  ({}: UserProfileScreenProps<Pages.MANAGE_SAVED_CARDS>) => {
    const { layout } = useTheme();

    return (
      <SafeScreen title={'Manage my cards'} displayBackIcon>
        <View style={[layout.colVCenter]} />
      </SafeScreen>
    );
  };

export default ManageSavedCards;
