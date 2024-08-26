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
import { ArrowPointIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';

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
  const { layout, borders, gutters, backgrounds, fonts } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const rotationValue = useSharedValue(0);
  const heightValue = useSharedValue(collapsedBoxHeight);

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
      style={[
        gutters.margin_10,
        borders.w_1,
        layout.crop,
        backgrounds.light,
        style,
      ]}>
      <Pressable
        onPress={toggleExpand}
        style={[
          layout.row,
          layout.justifyBetween,
          layout.itemsCenter,
          gutters.padding_10,
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          textAlign={'left'}
          style={[fonts.size_16, { ...titleStyle }]}>
          {title}
        </BaseText>
        {icon || (
          <Animated.View style={rotationStyle}>
            <ArrowPointIcon
              width={moderateScale(24)}
              height={moderateScale(24)}
              color={'black'}
            />
          </Animated.View>
        )}
      </Pressable>
      {expanded && (
        <View
          style={[
            gutters.padding_10,
            { borderBottomWidth: 1, borderBottomColor: '#006A73' },
          ]}>
          <BaseText
            textAlign={'left'}
            style={[fonts.size_16, { ...descriptionStyle }]}>
            {description}
          </BaseText>
        </View>
      )}
    </View>
  );
};

export default ExpandableView;
