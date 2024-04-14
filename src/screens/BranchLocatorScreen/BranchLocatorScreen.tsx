import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const BranchLocatorScreen =
  ({}: UserProfileScreenProps<Pages.BRANCH_LOCATOR_SCREEN>) => {
    const { layout } = useTheme();

    return (
      <SafeScreen title={'Branch locator'} displayBackIcon>
        <View style={[layout.colVCenter]} />
      </SafeScreen>
    );
  };

export default BranchLocatorScreen;
