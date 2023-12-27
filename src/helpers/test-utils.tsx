import React, { ReactNode } from 'react';

import { Provider } from 'react-redux';
import { cleanup, render, RenderOptions } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import reduxStore from '@/store';
import { MMKV } from 'react-native-mmkv';
import { ThemeProvider } from '@/theme';

const Providers = ({ children }: { children: ReactNode }) => {
  const storage = new MMKV();
  const store = reduxStore.getStore();
  return (
    // eslint-disable-next-line react-native/no-inline-styles
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider storage={storage}>
        <Provider store={store}>{children}</Provider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
};
export const customRender = (
  ui: React.ReactElement,
  options?: RenderOptions,
) => {
  return render(ui, { wrapper: Providers, ...options });
};
beforeEach(cleanup);
afterEach(cleanup);

export const callBackMock = jest.fn();
