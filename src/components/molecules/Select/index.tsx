import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { DropDownArrowIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { View, TouchableOpacity } from 'react-native';
import Spacer from '../Spacer';
import { FC } from 'react';
import { useTheme } from '@/theme';

interface ISelectProps {
  label: string;
  onPress: () => void;
  value?: string;
  placeholder: string;
}

const SelectComponent: FC<ISelectProps> = ({
  label,
  value,
  placeholder,
  onPress,
}) => {
  const { layout, gutters, fonts } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <View style={[layout.col, layout.flex_1]}>
      <BaseText variant={TextVariant.M}>{label}</BaseText>
      <Spacer height={moderateScale(10)} />
      <TouchableOpacity
        onPress={() => {
          onPress();
        }}
        style={[
          layout.row,
          isRTL && layout.rowReverse,

          layout.center,
          layout.justifyBetween,
          gutters.paddingHorizontal_16,
          {
            borderWidth: 1,
            borderColor: '#8ABABF',
            borderRadius: 12,
            height: moderateScale(56),
          },
        ]}>
        <BaseText
          weight={value ? TextWeight.SemiBold : TextWeight.Regular}
          variant={TextVariant.M}
          numberOfLines={1}
          ellipsizeMode={'tail'}
          style={[
            layout.fullWidth,
            isRTL && fonts.alignRight,
            { flex: value ? 1 : 0.9 },
          ]}>
          {value || placeholder}
        </BaseText>

        <DropDownArrowIcon width={16} height={16} style={{ flex: 0.1 }} />
      </TouchableOpacity>
    </View>
  );
};

export default SelectComponent;
