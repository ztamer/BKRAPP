import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import Animated, {
  Easing,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

export const ProcessPaymentLoader = ({
  isVisible,
  title,
}: {
  isVisible: boolean;
  title?: string;
}) => {
  const { images, layout, colors, backgrounds } = useTheme();
  const { t } = useTranslation(['loan']);

  const texts = [
    title ?? t('make_payment.processing_payment_timing'),
    t('make_payment.take_some_time'),
    t('make_payment.treat_yourself_w_some_drink'),
    t('make_payment.almost_there'),
  ];

  const [currentLine, setCurrentLine] = useState(0);

  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const nextLine = () => {
    // Move to the next line, but stop at the last line
    if (currentLine < texts.length - 1) {
      setCurrentLine(prev => prev + 1);
    }
  };
  const animateLineChange = () => {
    // Animate opacity to 0 (completely hide the current line)
    opacity.value = withTiming(
      0,
      { duration: 200, easing: Easing.linear },
      () => {
        runOnJS(nextLine)(); // Update the line after the current one is hidden

        translateY.value = 50; // Move text down (off the screen)
        translateY.value = withTiming(
          0,
          { duration: 200, easing: Easing.linear },
          () => {
            // Fade in the new line only after the translation is done
            opacity.value = withTiming(1, {
              duration: 200,
              easing: Easing.linear,
            });
          },
        );
      },
    );
  };

  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (currentLine < texts.length - 1) {
      const timeout = setTimeout(() => {
        animateLineChange(); // Trigger the animation
      }, 15000); // Delay for each line

      return () => clearTimeout(timeout);
    }
  }, [currentLine]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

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
        <Animated.View
          style={[
            {
              justifyContent: 'center',
            },
            animatedStyle,
          ]}>
          <BaseText variant={TextVariant.H2}>{texts[currentLine]}</BaseText>
        </Animated.View>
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
