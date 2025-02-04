import React from 'react';
import { Modal, View } from 'react-native';
import { useSelector } from 'react-redux';

import { moderateScale } from '@/helpers/dim';
import {
  LoaderModule,
  LoanModule,
  PaymentCardsModule,
  UserIdentityModule,
} from '@/store/localStore';
import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';
import { CommonModule } from '@retail/rise-frontend-state-management';

export const GlobalLoader = ({
  withBackdrop = true,
  displayLoader = false,
}: {
  withBackdrop?: boolean;
  displayLoader?: boolean;
}) => {
  const { images, layout } = useTheme();
  const globalLoader = useSelector(
    LoaderModule.selectors.getshowLoaderSelector,
  );
  const loanLoader = useSelector(LoanModule.selectors.getLoaderSelector);
  const userLoader = useSelector(
    UserIdentityModule.selectors.getLoaderSelector,
  );
  const isCardsListLoading = useSelector(
    PaymentCardsModule.selectors.getCardsLoader,
  );

  const otpChallenge = useSelector(CommonModule.selectors.getOtpSelector);

  const showLoader =
    globalLoader ||
    loanLoader ||
    userLoader ||
    isCardsListLoading ||
    displayLoader;

  return (
    <Modal
      visible={showLoader && !otpChallenge}
      animationType={'none'}
      transparent>
      <View
        style={[
          layout.fullHeight,
          layout.center,
          withBackdrop && { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
        ]}>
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
