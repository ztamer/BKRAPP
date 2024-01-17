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

const queryClient = new QueryClient();

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();
  const dispatch = globalState.getDispatch();

  useEffect(() => {
    const handleDeepLink = (event: any) => {
      const { url } = event;
      const { requestId, handoverToken } =
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        globalApplicationContext.getBodyLogin(url.toString());
      console.info(
        'getHandoverTokenValue -->',
        globalApplicationContext.getHandoverTokenValue(),
      );

      globalApplicationContext.setHandoverTokenValue(handoverToken);
      if (requestId) {
        dispatch(
          AuthModule.actions.getChallengeInfoAction({
            pathVariable: { requestId },
          }),
        );
      } else if (handoverToken) {
        dispatch(AuthModule.actions.whoAmiAction());
      }
    };

    Linking.addEventListener('url', handleDeepLink);

    return () => {
      // Linking.removeEventListener('url', handleDeepLink);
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
