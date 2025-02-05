import React, { useEffect, useState } from 'react';
import { Modal, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import LottieView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const ProcessPaymentLoader = ({
  isVisible,
  title,
}: {
  isVisible: boolean;
  title?: string;
}) => {
  const { images, layout, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation(['loan']);

  const texts = [
    title ?? t('make_payment.processing_payment_timing'),
    t('make_payment.take_some_time'),
    t('make_payment.treat_yourself_w_some_drink'),
    t('make_payment.almost_there'),
  ];

  const [currentLine, setCurrentLine] = useState(0); // Track the current text index

  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  // Function to trigger the next text animation
  const startNextTextAnimation = () => {
    if (currentLine === texts.length - 1) return;
    // Animate the current text out (translate up and fade out)
    translateY.value = withTiming(-10, { duration: 500, easing: Easing.ease });
    opacity.value = withTiming(
      0,
      { duration: 500, easing: Easing.ease },
      () => {
        // Check if the current text is the last one
        // Switch to the next text if not at the end
        runOnJS(setCurrentLine)(currentLine + 1);

        // Immediately reset position and opacity for the next text coming in from the bottom
        translateY.value = 10; // Start the next text slightly below
        opacity.value = 0; // Start with opacity 0 for the next text

        // Now animate the next text to fade in and move up
        opacity.value = withTiming(1, { duration: 500, easing: Easing.ease });
        translateY.value = withTiming(0, {
          duration: 1000,
          easing: Easing.ease,
        });
      },
    );
  };

  // Trigger the text change after the component mounts
  useEffect(() => {
    const interval = setInterval(() => {
      startNextTextAnimation();
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval); // Clean up the interval
  }, [currentLine]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  return (
    <Modal visible={isVisible}>
      <View
        style={{
          backgroundColor: colors.primaryLight300,
        }}>
        <View
          style={[
            layout.itemsCenter,
            layout.fullHeight,
            layout.fullWidth,
            layout.justifyCenter,
          ]}>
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
            { paddingBottom: insets.bottom + moderateScale(20) },
          ]}>
          <BaseText variant={TextVariant.M}>
            {t('make_payment.processing_payment_timing')}
          </BaseText>
        </View>
      </View>
    </Modal>
  );
};

export default ProcessPaymentLoader;
