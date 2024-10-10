import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, TextStyle, View, ViewStyle } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { ArrowstrokeIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

interface ExpandableViewProps {
  title: string;
  description: string;
  collapsedBoxHeight?: number;
  descriptionStyle?: TextStyle;
  titleStyle?: TextStyle;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const ExpandableView: React.FC<ExpandableViewProps> = ({
  title,
  description,
  collapsedBoxHeight = moderateScale(80),
  descriptionStyle,
  titleStyle,
  icon,
  style,
}) => {
  const { layout, borders, gutters, common, fonts } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const rotationValue = useSharedValue(0);
  const heightValue = useSharedValue(collapsedBoxHeight);
  const { isRTL } = useLanguageOrientation();

  const animateRotation = useCallback(() => {
    rotationValue.value = withTiming(expanded ? 1 : 0, { duration: 200 });
  }, [expanded, rotationValue]);

  useEffect(() => {
    animateRotation();
  }, [animateRotation, expanded]);

  const toggleExpand = () => {
    setExpanded(!expanded);
    const toValue = expanded
      ? collapsedBoxHeight
      : collapsedBoxHeight + descriptionHeight + 40;
    heightValue.value = withTiming(toValue, { duration: 200 });
  };

  const descriptionHeight = useMemo(() => {
    return description.split('\n').length * 20;
  }, [description]);

  const rotationStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${interpolate(rotationValue.value, [0, 1], [0, -Math.PI])}rad`,
      },
    ],
  }));

  return (
    <View
      style={[gutters.marginHorizontal_10, borders.w_1, layout.crop, style]}>
      <Pressable
        onPress={toggleExpand}
        style={[
          layout.row,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.paddingLeft_10,
          gutters.paddingVertical_10,
          gutters.paddingHorizontal_5,
          isRTL && layout.rowReverse,
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          textAlign={isRTL ? 'right' : 'left'}
          style={[fonts.size_16, { ...titleStyle }]}>
          {title}
        </BaseText>
        {icon || (
          <Animated.View style={rotationStyle}>
            <ArrowstrokeIcon
              width={moderateScale(16)}
              height={moderateScale(8)}
              color={'black'}
            />
          </Animated.View>
        )}
      </Pressable>
      {expanded && (
        <View style={[gutters.paddingHorizontal_10]}>
          <BaseText
            textAlign={isRTL ? 'right' : 'left'}
            style={[fonts.size_16, { ...descriptionStyle }]}>
            {description}
          </BaseText>
        </View>
      )}
      <View
        style={[
          common.divider,
          layout.fullWidth,
          gutters.marginHorizontal_10,
          gutters.marginVertical_10,
          { borderColor: expanded ? '#006A73' : '#DEEBED' },
        ]}
      />
    </View>
  );
};

export default ExpandableView;
