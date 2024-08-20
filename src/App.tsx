import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { initializeMMKVFlipper } from 'react-native-mmkv-flipper-plugin';
import React, { useEffect } from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { sharedLocalStorage } from '@/localStorage';
import { StyleSheet } from 'react-native';
import Instana from '@instana/react-native-agent';
import { INSTANA_KEY, INSTANA_URL } from '@/config/instana';
import { BiometricProvider } from '@/contexts/BiometricContext';
import { GlobalLoader } from '@/components/molecules';
import { OtpModal } from './components/organism';
import { defaultDeeplinkHandle } from './navigators/utils';

const queryClient = new QueryClient();

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();
  // const dispatch = globalState.getDispatch();

  useEffect(() => {
    Instana.setup(INSTANA_KEY, INSTANA_URL, null);
    Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);

    const subscribe = defaultDeeplinkHandle(url => url);
    return () => {
      subscribe.remove();
    };
  }, []);

  return (
    <BiometricProvider>
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.flex1}>
          <ThemeProvider storage={storage}>
            <BottomSheetModalProvider>
              <Provider store={store}>
                <QueryClientProvider client={queryClient}>
                  <SafeAreaView>
                    <ApplicationNavigator />
                  </SafeAreaView>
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

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
});

export default App;
