import { View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import BaseText, {
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { SCREEN_HEIGHT } from '@gorhom/bottom-sheet';
import { useScrollY } from '@/store/ScrollContext';
import { useSelector } from 'react-redux';
import { offersListSelector } from '@/store/localStore/lookups/selectors';
import { Offers } from '@/types/schemas/lookups';

interface IQuestionCardProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  withAnimation?: boolean;
}
export default function QuestionCard({
  title,
  description,
  buttonText,
  onButtonPress,
  buttonStyle,
  withAnimation = false,
}: IQuestionCardProps) {
  const { fonts, layout, backgrounds, gutters, borders } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const scrollY = useScrollY();

  const offersList: Offers | [] = useSelector(offersListSelector) ?? [];

  const faqAnimation = useAnimatedStyle(() => {
    const triggerScroll = offersList?.length
      ? SCREEN_HEIGHT * 0.7
      : SCREEN_HEIGHT * 0.4;

    const translateY = interpolate(
      scrollY.value,
      [triggerScroll - 50, triggerScroll],
      [20, 0],
      Extrapolate.CLAMP,
    );

    const scale = interpolate(
      scrollY.value,
      [triggerScroll - 100, triggerScroll],
      [0.8, 1],
      Extrapolate.CLAMP,
    );

    return {
      transform: [
        { translateY: withSpring(translateY, { damping: 12, stiffness: 80 }) },
        { scale },
      ],
      opacity: interpolate(
        scrollY.value,
        [triggerScroll - 100, triggerScroll],
        [0.5, 1],
        Extrapolate.CLAMP,
      ),
    };
  });

  return (
    <Animated.View
      style={[
        layout.flex_1,
        { gap: moderateScale(16) },
        withAnimation && faqAnimation,
      ]}>
      <View style={[layout.flex_1, { gap: moderateScale(8) }]}>
        <BaseText style={[fonts.size_20]} color={'dark'}>
          {title}
        </BaseText>
        <BaseText style={[fonts.regular, fonts.size_16, { color: '#565656' }]}>
          {description}
        </BaseText>
      </View>
      <TouchableOpacity
        onPress={() => {
          onButtonPress && onButtonPress();
        }}
        style={[
          layout.center,
          gutters.paddingVertical_10,
          gutters.paddingHorizontal_16,
          borders.rounded_50,
          backgrounds.primaryLight500,
          { width: moderateScale(110) },
          buttonStyle,
          { alignSelf: !isRTL ? 'flex-start' : 'flex-end' },
        ]}>
        <BaseText
          variant={TextVariant.M}
          weight={TextWeight.Bold}
          color={'primary'}>
          {buttonText}
        </BaseText>
      </TouchableOpacity>
    </Animated.View>
  );
}
