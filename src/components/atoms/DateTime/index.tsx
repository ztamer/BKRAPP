import React from 'react';
import { Text, View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { CalendarIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import { TestIDs } from '@/enums/TestIDs';

type DateTimeProps = {
  date: string | number;
  fontColor?: string;
};
const DateTime = ({ date, fontColor }: DateTimeProps) => {
  const { layout, fonts, gutters } = useTheme();
  return (
    <View style={[layout.row]}>
      <CalendarIcon
        testID={TestIDs.CALENDER_ICON}
        width={moderateScale(14)}
        height={moderateScale(14)}
        fill={fontColor}
      />
      <Text
        testID={TestIDs.DISPLAYED_DATE}
        style={[fonts.textDisabled, fonts.size_10, gutters.marginHorizontal_5]}>
        {date}
      </Text>
    </View>
  );
};
export default DateTime;
