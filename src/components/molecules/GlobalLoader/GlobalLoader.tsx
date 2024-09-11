import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

import { moderateScale } from '@/helpers/dim';
import {
  LoaderModule,
  LoanModule,
  UserIdentityModule,
} from '@/store/localStore';
import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';
import Modal from 'react-native-modal';

export const GlobalLoader = () => {
  const { images, layout } = useTheme();
  const globalLoader = useSelector(
    LoaderModule.selectors.getshowLoaderSelector,
  );
  const loanLoader = useSelector(LoanModule.selectors.getLoaderSelector);
  const userLoader = useSelector(
    UserIdentityModule.selectors.getLoaderSelector,
  );
  const showLoader = globalLoader || loanLoader || userLoader;

  return (
    <Modal isVisible={showLoader} backdropOpacity={0.4}>
      <View style={[layout.selfCenter]}>
        <LottieView
          autoPlay
          source={images.animations.wobblingLemon}
          style={{ width: moderateScale(200), height: moderateScale(100) }}
          speed={1.5}
        />
      </View>
    </Modal>
  );
};

export default GlobalLoader;
