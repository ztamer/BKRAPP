import React from 'react';
import { useSelector } from 'react-redux';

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
  return (
    <Modal isVisible={showLoader} backdropOpacity={0.4}>
      <ImageVariant
        source={images.loader}
        style={[
          layout.selfCenter,
          { height: moderateScale(100), width: moderateScale(100) },
        ]}
        resizeMode={'contain'}
      />
    </Modal>
  );
};
export default GlobalLoader;
