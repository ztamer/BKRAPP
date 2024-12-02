import { createContext, PropsWithChildren, useContext } from 'react';
import { SharedValue, useSharedValue } from 'react-native-reanimated';

const ScrollContext = createContext<SharedValue<number> | null>(null);

export const ScrollProvider = ({ children }: PropsWithChildren) => {
  const scrollY = useSharedValue(0);
  return (
    <ScrollContext.Provider value={scrollY}>{children}</ScrollContext.Provider>
  );
};

export const useScrollY = (): SharedValue<number> => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollY must be used within a ScrollProvider');
  }
  return context;
};
