import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Animated, Easing } from 'react-native';

import {
  LoaderModule,
  LoanModule,
  MerchantModule,
  UserIdentityModule,
} from '@/store/localStore';
import Modal from 'react-native-modal';
import { useTheme } from '@/theme';
import { ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';

export const GlobalLoader = () => {
  const { images, layout } = useTheme();
  const globalLoader = useSelector(
    LoaderModule.selectors.getshowLoaderSelector,
  );
  const loanLoader = useSelector(LoanModule.selectors.getLoaderSelector);
  const merchantLoader = useSelector(
    MerchantModule.selectors.getMerchantLoaderSelector,
  );
  const userLoader = useSelector(
    UserIdentityModule.selectors.getLoaderSelector,
  );
  const showLoader = globalLoader || loanLoader || merchantLoader || userLoader;

  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spin = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 700,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    if (showLoader) {
      spin.start();
    } else {
      spin.stop();
      spinValue.setValue(0);
    }

    return () => spin.stop();
  }, [showLoader]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Modal isVisible={showLoader} backdropOpacity={0.4}>
      <Animated.View
        style={[
          layout.selfCenter,
          { height: moderateScale(100), width: moderateScale(100) },
          { transform: [{ rotate: spin }] },
        ]}>
        <ImageVariant
          source={images.launcher}
          // eslint-disable-next-line react-native/no-inline-styles
          style={{ height: '100%', width: '100%' }}
          resizeMode={'contain'}
        />
      </Animated.View>
    </Modal>
  );
};

export default GlobalLoader;
