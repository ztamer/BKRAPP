import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { TickIcon } from '@/components/atoms/Icons';
import Animated, { EntryExitTransition } from 'react-native-reanimated';
import { moderateScale } from '@/helpers/dim';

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
  const { colors, layout, gutters } = useTheme();

  return (
    <TouchableOpacity
      onPress={onSelect}
      style={[layout.row, layout.justifyBetween, gutters.marginVertical_10]}>
      <BaseText variant={TextVariant.M} weight={TextWeight.SemiBold}>
        {label}
      </BaseText>
      {type === 'radio' ? (
        <View
          style={[
            layout.center,
            layout.justifyCenter,
            {
              height: moderateScale(20),
              width: moderateScale(20),
              borderRadius: moderateScale(10),
              borderWidth: moderateScale(2),
              borderColor: colors.primary,
            },
          ]}>
          {isSelected && (
            <View
              style={{
                height: moderateScale(10),
                width: moderateScale(10),
                borderRadius: moderateScale(5),
                backgroundColor: colors.primary,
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
            gutters.marginHorizontal_10,
            layout.justifyCenter,
            {
              height: moderateScale(20),
              width: moderateScale(20),
              borderRadius: moderateScale(5),
              borderWidth: moderateScale(2),
              borderColor: colors.primary,
            },
          ]}>
          {isSelected && <TickIcon />}
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

export default FilterButton;
