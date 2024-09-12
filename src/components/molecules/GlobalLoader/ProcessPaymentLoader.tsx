import React from 'react';
import { View } from 'react-native';

import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';

export const ProcessPaymentLoader = ({
  isVisible,
  title,
}: {
  isVisible: boolean;
  title?: string;
}) => {
  const { images, layout, colors, backgrounds } = useTheme();
  const { t } = useTranslation(['loan']);

  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={1}
      style={[backgrounds.primaryLight300, layout.flex_1]}
      backdropColor={colors.primaryLight300}>
      <View style={[layout.itemsCenter]}>
        <LottieView
          autoPlay
          source={images.animations.glassLoader}
          style={[layout.fullWidth, { height: moderateScale(200) }]}
          speed={1.5}
        />
        <BaseText variant={TextVariant.H2}>
          {title || t('make_payment.processing_payment')}
        </BaseText>
      </View>

      <View
        style={[
          layout.absolute,
          layout.bottom0,
          layout.fullWidth,
          layout.itemsCenter,
        ]}>
        <BaseText variant={TextVariant.M}>
          {t('make_payment.processing_payment_timing')}
        </BaseText>
      </View>
    </Modal>
  );
};

export default ProcessPaymentLoader;
