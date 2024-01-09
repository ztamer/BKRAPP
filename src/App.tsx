import 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigators/Application';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './translations';
import { Provider } from 'react-redux';
import globalState from '@/store';
import { initializeMMKVFlipper } from 'react-native-mmkv-flipper-plugin';
import React from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { sharedLocalStorage } from '@/localStorage';

const queryClient = new QueryClient();

export const storage = sharedLocalStorage;
if (__DEV__) {
  initializeMMKVFlipper({ default: storage });
}

function App() {
  const store = globalState.getStore();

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
