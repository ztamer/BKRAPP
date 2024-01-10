import React, { memo } from 'react';
import {
  Insets,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { EntryExitTransition } from 'react-native-reanimated';
import { Dim } from '@/helpers/dim';

import { TickIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import { isRTL } from '@/helpers/utils';
import { TestIDs } from '@/enums/TestIDs';

type CheckBoxProps = {
  selected: boolean;
  label?: string;
  labelWidth?: number;
  labelStyle?: TextStyle;
  onPress: () => void;
  hitSlop?: Insets;
  showCheckBox?: boolean;
};

const CheckBox = ({
  selected,
  onPress,
  label,
  labelStyle,
  labelWidth,
  hitSlop,
  showCheckBox,
}: CheckBoxProps) => {
  const handlePress = () => {
    onPress();
  };

  const { fonts, common, layout, gutters } = useTheme();
  const styles = StyleSheet.create({
    label: {
      width: Dim.getHorizontalDimension(labelWidth || 200),
    },
    checkBoxBorder: {
      borderWidth: 1,
      width: Dim.getDimension(23),
      height: Dim.getDimension(23),
    },
  });

  return (
    <TouchableOpacity onPress={handlePress} hitSlop={hitSlop}>
      <View
        style={[
          layout.row,
          layout.itemsStart,
          gutters.marginBottom_16,
          isRTL && layout.rowReverse,
        ]}>
        {showCheckBox && (
          <Animated.View
            layout={EntryExitTransition}
            style={[
              common.borderSecondaryReset,
              styles.checkBoxBorder,
              layout.row,
              layout.center,
              gutters.marginHorizontal_10,
            ]}
            testID={TestIDs.CHECK_BOX_ICON}>
            {selected && (
              <TickIcon
                style={[layout.center, layout.selfCenter]}
                width={Dim.getDimension(14)}
                height={Dim.getDimension(14)}
                testID={TestIDs.TICK_ICON}
              />
            )}
          </Animated.View>
        )}
        <Text
          style={[fonts.bold, styles.label, fonts.textSecondary, labelStyle]}
          testID={TestIDs.CHECK_BOX_TEXT_LABEL}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default memo(CheckBox);
