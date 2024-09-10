import React from 'react';
import { useSelector } from 'react-redux';
import { Modal, View } from 'react-native';

import {
  LoaderModule,
  LoanModule,
  MerchantModule,
  UserIdentityModule,
} from '@/store/localStore';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import LottieView from 'lottie-react-native';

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

  return (
    <Modal visible={showLoader} animationType={'none'} transparent>
      <View style={[layout.fullHeight, layout.center]}>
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
