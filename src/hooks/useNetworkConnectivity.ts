'use no memo';

/* eslint-disable no-restricted-imports */

import { useEffect } from 'react';
import * as Network from 'expo-network';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';

import { AppScreenProps } from '@/types/navigation';

export const useNetworkConnectivity = () => {
  const navigation =
    useNavigation<AppScreenProps<Pages.HOME_SCREEN>['navigation']>();

  useEffect(() => {
    const checkNetwork = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        if (!(state.isConnected && state.isInternetReachable)) {
          navigation.navigate(Pages.NO_NETWORK, {});
        }
      } catch (error) {
        navigation.navigate(Pages.NO_NETWORK, {});
      }
    };

    checkNetwork();
  }, [navigation]);
};
