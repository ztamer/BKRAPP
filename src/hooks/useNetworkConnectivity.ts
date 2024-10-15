import { useEffect, useCallback } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';
import { ConnectivityService } from '@/store/localStore/connectivity/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { debounce } from 'lodash';
import { AppScreenProps } from '@/types/navigation';

const connectivityService = new ConnectivityService(globalApplicationContext);

export const useNetworkConnectivity = () => {
  const navigation =
    useNavigation<AppScreenProps<Pages.HOME_SCREEN>['navigation']>();

  const checkServerConnection = async () => {
    try {
      const response = await connectivityService.checkConnectivity();
      if (typeof response !== 'boolean') {
        navigation.navigate(Pages.NO_NETWORK);
      }

      // else if (
      //   navigation.getState().routes[navigation.getState().routes.length - 1]
      //     .name === 'NoNetwork'
      // ) {
      //   navigation.goBack();
      // }
    } catch (error) {
      navigation.navigate(Pages.NO_NETWORK);
    }
  };

  const debouncedCheckServerConnection = useCallback(
    debounce(checkServerConnection, 1000),
    [],
  );

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected === null || state.isInternetReachable === null) {
        return;
      }

      if (state.isConnected && state.isInternetReachable) {
        debouncedCheckServerConnection();
      } else {
        navigation.navigate(Pages.NO_NETWORK);
      }
    });

    return () => {
      unsubscribe();
      debouncedCheckServerConnection.cancel(); // Clean up the debounce
    };
  }, [navigation, debouncedCheckServerConnection]);

  return null;
};
