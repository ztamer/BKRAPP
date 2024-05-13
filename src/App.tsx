import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { initializeMMKVFlipper } from 'react-native-mmkv-flipper-plugin';
import React, { useEffect } from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { sharedLocalStorage } from '@/localStorage';
import globalApplicationContext from '@/store/globalApplicationContext';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { Linking, StyleSheet } from 'react-native';
import Instana from '@instana/react-native-agent';
import { INSTANA_KEY, INSTANA_URL } from '@/config/instana';
import { BiometricProvider } from '@/contexts/BiometricContext';
import { GlobalLoader } from '@/components/molecules';
import { OtpModal } from './components/organism';

const queryClient = new QueryClient();

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();
  const dispatch = globalState.getDispatch();
  useEffect(() => {
    Instana.setup(INSTANA_KEY, INSTANA_URL, null);
    Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);
    const handleDeepLink = (event: any) => {
      const { url } = event;
      if (!url.toString().includes('logout')) {
        //   globalApplicationContext.getBodyLogin(url.toString());
        // globalApplicationContext.setHandoverTokenValue(handoverToken);
        const queryParams = globalApplicationContext.parseUrlQueryParams(
          url as string,
        );
        if (queryParams) {
          dispatch(
            AuthModule.actions.authLoginRequestAction({
              queryParams,
            }),
          );
        } else {
          dispatch(AuthModule.actions.whoAmiAction());
        }
      }
    };

    const subscribe = Linking.addEventListener('url', handleDeepLink);
    return () => {
      subscribe.remove();
    };
  }, []);
  const styles = StyleSheet.create({
    flex1: {
      flex: 1,
    },
  });
  return (
    <BiometricProvider>
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.flex1}>
          <ThemeProvider storage={storage}>
            <BottomSheetModalProvider>
              <Provider store={store}>
                <QueryClientProvider client={queryClient}>
                  <ApplicationNavigator />
                </QueryClientProvider>
                <GlobalLoader />
                <OtpModal />
              </Provider>
            </BottomSheetModalProvider>
          </ThemeProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </BiometricProvider>
  );
}

export default App;
