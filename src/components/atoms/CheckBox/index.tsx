import { Dim } from '@/helpers/dim';
import React from 'react';
import {
  Insets,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Animated, { EntryExitTransition } from 'react-native-reanimated';

import { TickIcon } from '@/components/atoms/Icons';
import { TestIDs } from '@/enums/TestIDs';
import { useTheme } from '@/theme';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type CheckBoxProps = {
  selected: boolean;
  label?: string;
  labelWidth?: number;
  labelStyle?: StyleProp<TextStyle>;
  onPress: () => void;
  hitSlop?: Insets;
  showCheckBox?: boolean;
  wrapperStyle?: StyleProp<ViewStyle>;
  iconContainerStyle?: StyleProp<ViewStyle>;
};

const CheckBox = ({
  selected,
  onPress,
  label,
  labelStyle,
  labelWidth,
  hitSlop,
  showCheckBox,
  wrapperStyle,
  iconContainerStyle,
}: CheckBoxProps) => {
  const handlePress = () => {
    onPress();
  };

  const { fonts, common, backgrounds, layout, gutters, colors } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const styles = StyleSheet.create({
    label: {
      width: Dim.getHorizontalDimension(labelWidth || 200),
    },
    checkBoxBorder: {
      borderWidth: 1,
      width: Dim.getDimension(35),
      height: Dim.getDimension(35),
      borderRadius: 8,
    },
  });

  return (
    <TouchableOpacity onPress={handlePress} hitSlop={hitSlop}>
      <View
        style={[
          layout.row,
          layout.rowHCenter,
          isRTL && layout.rowReverse,
          wrapperStyle,
        ]}>
        {showCheckBox && (
          <Animated.View
            layout={EntryExitTransition}
            style={[
              common.borderSecondaryReset,
              styles.checkBoxBorder,
              layout.row,
              layout.center,
              gutters.margin_10,
              backgrounds.light,
              iconContainerStyle,
            ]}
            testID={TestIDs.CHECK_BOX_ICON}>
            {selected && (
              <TickIcon
                style={[layout.center, layout.selfCenter]}
                width={Dim.getDimension(20)}
                height={Dim.getDimension(20)}
                testID={TestIDs.TICK_ICON}
                color={colors.primaryLime}
              />
            )}
          </Animated.View>
        )}
        <Text
          style={[styles.label, fonts.textSecondary, labelStyle]}
          testID={TestIDs.CHECK_BOX_TEXT_LABEL}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CheckBox;
