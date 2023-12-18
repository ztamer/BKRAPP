import { useEffect } from 'react';
import {
  Image,
  StyleSheet,
  View,
} from 'react-native';


import { Dim } from '@/helpers/dim';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';

type StartUpProps = {
  setIsLoading?: (val: boolean) => void;
};

const SplashScreen = ({ setIsLoading }: StartUpProps) => {
  const [isRestarting, _setIsRestarting] = useMMKVBoolean(
    StorageKeys.IS_RESTART,
  );

  const init = async () => {
    await new Promise(resolve =>
      setTimeout(() => {
        resolve(true);
      }, 5000),
    );
  };

  useEffect(() => {
    setIsLoading && init().then(() => setIsLoading(false));
  }, []);
  
  return (
    <View
      style={[StyleSheet.absoluteFillObject, {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }]}>
          <Image
            source={require('../../theme/assets/images/logo.png')}
            style={styles.logoPosition}
          />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: Dim.getDimension(270),
  },
  logoPosition: {
    bottom: 118,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
  },
});
export default SplashScreen;
