import 'react-native-gesture-handler';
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
import { Linking } from 'react-native';
import Instana from '@instana/react-native-agent';

const queryClient = new QueryClient();

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();
  const dispatch = globalState.getDispatch();

  useEffect(() => {
    Instana.setup(
      'dlS07Y3ERemnzkmqbMEylg',
      'https://eum-coral-saas.instana.io/mobile',
      null,
    );
    Instana.setView('Webview: FitBit authorization');
    Instana.setIgnoreURLsByRegex(['http://localhost:8081.*']);
    const handleDeepLink = (event: any) => {
      const { url } = event;
      const { requestId, handoverToken } =
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        globalApplicationContext.getBodyLogin(url.toString());
      globalApplicationContext.setHandoverTokenValue(handoverToken);
      if (requestId) {
        dispatch(
          AuthModule.actions.getChallengeInfoAction({
            pathVariable: { requestId },
            queryParams: { 'handover-token': handoverToken },
          }),
        );
      } else if (handoverToken) {
        dispatch(AuthModule.actions.whoAmiAction());
      }
    };

    const subscribe = Linking.addEventListener('url', handleDeepLink);
    return () => {
      subscribe.remove();
    };
  }, []);
  return (
    <BottomSheetModalProvider>
      <Provider store={store}>
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider storage={storage}>
              <ApplicationNavigator />
            </ThemeProvider>
          </QueryClientProvider>
        </SafeAreaProvider>
      </Provider>
    </BottomSheetModalProvider>
  );
}

export default App;
