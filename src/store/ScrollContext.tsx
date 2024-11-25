import { createContext, PropsWithChildren, useContext } from 'react';
import { SharedValue, useSharedValue } from 'react-native-reanimated';

//@ts-ignore-next-line
const ScrollContext = createContext<SharedValue<number>>();

export const ScrollProvider = ({ children }: PropsWithChildren) => {
  const scrollY = useSharedValue(0);
  return (
    <ScrollContext.Provider value={scrollY}>{children}</ScrollContext.Provider>
  );
};

export const useScrollY = () => useContext(ScrollContext);
