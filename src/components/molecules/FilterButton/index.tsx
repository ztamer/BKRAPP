import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import Animated, { EntryExitTransition } from 'react-native-reanimated';
import { moderateScale } from '@/helpers/dim';
import { StyledCheckBox } from '@/components/atoms/Icons/styled-icons/StyledCheckBox';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

interface FilterButtonProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  type?: 'radio' | 'checkBox';
}
const FilterButton: React.FC<FilterButtonProps> = ({
  label,
  isSelected,
  onSelect,
  type = 'radio',
}) => {
  const { colors, layout, gutters, backgrounds } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <TouchableOpacity
      onPress={onSelect}
      style={[
        layout.row,
        layout.justifyBetween,
        gutters.padding_12,
        isRTL && layout.rowReverse,
        { backgroundColor: isSelected ? '#C3D72D' : 'transparent' },
      ]}>
      <BaseText
        variant={TextVariant.M}
        weight={isSelected ? TextWeight.SemiBold : TextWeight.Regular}>
        {label}
      </BaseText>
      {type === 'radio' ? (
        <View
          style={[
            layout.center,
            layout.justifyCenter,
            {
              height: moderateScale(23),
              width: moderateScale(23),
              borderRadius: moderateScale(50),
              borderWidth: isSelected ? moderateScale(5) : moderateScale(2),
              borderColor: isSelected
                ? backgrounds.primary.backgroundColor
                : colors.gray100,
            },
          ]}>
          {isSelected && (
            <View
              style={{
                height: moderateScale(10),
                width: moderateScale(10),
                borderRadius: moderateScale(5),
                backgroundColor: colors.primaryLight,
              }}
            />
          )}
        </View>
      ) : (
        <Animated.View
          layout={EntryExitTransition}
          style={[
            layout.row,
            layout.center,
            layout.justifyCenter,
            {
              height: moderateScale(25),
              width: moderateScale(25),
              borderRadius: moderateScale(5),
              borderWidth: moderateScale(2),
              borderColor: isSelected
                ? backgrounds.primary.backgroundColor
                : colors.gray100,
              backgroundColor: isSelected
                ? backgrounds.primary.backgroundColor
                : 'transparent',
            },
          ]}>
          {isSelected && <StyledCheckBox />}
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

export default FilterButton;
