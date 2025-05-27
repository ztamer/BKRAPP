'use no memo';

/* eslint-disable no-restricted-imports */

import { useCallback, useEffect } from 'react';
import * as Network from 'expo-network';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';
import { ConnectivityService } from '@/store/localStore/connectivity/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { throttle } from 'lodash';
import { AppScreenProps } from '@/types/navigation';

const connectivityService = new ConnectivityService(globalApplicationContext);

export const useNetworkConnectivity = () => {
  const navigation =
    useNavigation<AppScreenProps<Pages.HOME_SCREEN>['navigation']>();

  const checkServerConnection = async () => {
    const response = await connectivityService.checkConnectivity();
    if (typeof response !== 'boolean') {
      navigation.navigate(Pages.NO_NETWORK, {});
    }

    // else if (
    //   navigation.getState().routes[navigation.getState().routes.length - 1]
    //     .name === 'NoNetwork'
    // ) {
    //   navigation.goBack();
    // }
  };

  const debouncedCheckServerConnection = useCallback(
    // eslint-disable-next-line react-compiler/react-compiler
    throttle(checkServerConnection, 3000, { trailing: false }),
    [],
  );

  useEffect(() => {
    const checkNetwork = async () => {
      try {
        const state = await Network.getNetworkStateAsync();

        if (state.isConnected && state.isInternetReachable) {
          debouncedCheckServerConnection();
        } else {
          navigation.navigate(Pages.NO_NETWORK, {});
        }
      } catch (error) {
        navigation.navigate(Pages.NO_NETWORK, {});
      }
    };

    checkNetwork();
    return () => {
      debouncedCheckServerConnection.cancel();
    };
  }, [navigation, debouncedCheckServerConnection]);
};
