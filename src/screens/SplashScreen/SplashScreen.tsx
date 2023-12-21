import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { Dim } from '@/helpers/dim';
import { useTheme } from '@/theme';

type StartUpProps = {
  setIsLoading?: (val: boolean) => void;
};

function SplashScreen({ setIsLoading }: StartUpProps) {
  const { layout } = useTheme();
  const init = async () => {
    await new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 5000);
    });
  };

  useEffect(() => {
    init().finally(() => {
      setIsLoading?.(false);
    });
  }, []);

  return (
    <View
      style={[
        StyleSheet.absoluteFillObject,
        layout.col,
        layout.itemsCenter,
        layout.justifyCenter,
      ]}>
      <Image
        source={require('../../theme/assets/images/logo.png')}
        style={styles.logoPosition}
      />
    </View>
  );
}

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
