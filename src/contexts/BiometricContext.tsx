import React, { createContext, useContext, useMemo, useState } from 'react';
import { ReactNativeBiometricsLegacy } from 'react-native-biometrics/index';
import ReactNativeBiometrics from 'react-native-biometrics';

interface BiometricContextValue {
  biometricSecret: string | null;
  authenticateAndGenerateSecret: () => Promise<void>;
}

const BiometricContext = createContext<BiometricContextValue>({
  biometricSecret: null,
  authenticateAndGenerateSecret: async () => {},
});

export const useBiometric = (): BiometricContextValue => {
  return useContext(BiometricContext);
};

export function BiometricProvider({ children }: { children: React.ReactNode }) {
  const [biometricSecret, setBiometricSecret] = useState<string | null>(null);

  const authenticateAndGenerateSecret = async () => {
    try {
      const { biometryType } =
        await ReactNativeBiometricsLegacy.isSensorAvailable();

      if (biometryType) {
        const rnBiometrics = new ReactNativeBiometrics();

        await rnBiometrics.createKeys().then(resultObject => {
          const { publicKey } = resultObject;
          console.log('publicKey ------', publicKey);
          if (publicKey) {
            setBiometricSecret(publicKey);
          } else {
            console.error('Biometric authentication failed');
          }
        });
      } else {
        console.error(`Biometric sensor not available!`);
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
    }
  };

  const value = useMemo<BiometricContextValue>(
    () => ({
      biometricSecret,
      authenticateAndGenerateSecret,
    }),
    [biometricSecret, authenticateAndGenerateSecret],
  );

  return (
    <BiometricContext.Provider value={value}>
      {children}
    </BiometricContext.Provider>
  );
}
