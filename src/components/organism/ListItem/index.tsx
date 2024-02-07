import React from 'react';
import { Text, Animated, TouchableOpacity, View } from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import { isRTL } from '@/helpers/utils';
import { DeleteBinIcon, EyeIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import { DateTime } from '@/components/atoms';

type AnimatedInterpolation = ReturnType<Animated.Value['interpolate']>;

type ListItemProps = {
  title: string;
  description?: string;
  date: string;
  disableSwipe?: boolean;
  itemState?: string;
  deleteItem?: () => void;
  showDetails?: () => void;
  disableDetails?: boolean;
};
const LIST_ITEM_HEIGHT = Dim.getDimension(109);
const SIDE_BUTTON_WIDTH = Dim.getHorizontalDimension(70);
const ListItem = ({
  title,
  date,
  description,
  deleteItem,
  showDetails,
  disableSwipe,
  disableDetails,
}: ListItemProps) => {
  const { layout, fonts, backgrounds, gutters, colors, common } = useTheme();
  const renderRightActions = (progress: AnimatedInterpolation) => {
    const trans = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [isRTL ? -SIDE_BUTTON_WIDTH : SIDE_BUTTON_WIDTH, 0],
      extrapolate: 'clamp',
    });
    return (
      <RectButton onPress={deleteItem} style={[{ width: SIDE_BUTTON_WIDTH }]}>
        <Animated.View
          style={[
            common.roundBorder,
            layout.center,
            backgrounds.gray100,
            gutters.marginLeft_10,
            layout.flex_1,
            {
              transform: [{ translateX: trans }],
            },
          ]}>
          <DeleteBinIcon />
        </Animated.View>
      </RectButton>
    );
  };
  return (
    <Swipeable
      {...(!disableSwipe &&
        (isRTL
          ? { renderLeftActions: renderRightActions }
          : { renderRightActions }))}>
      <View
        style={[
          common.roundBorder,
          backgrounds.gray100,
          common.borderSecondaryReset,
          { height: LIST_ITEM_HEIGHT },
          layout.justifyBetween,
          gutters.padding_10,
          layout.crop,
        ]}>
        <View style={[layout.row, layout.justifyBetween]}>
          <View style={layout.shrink}>
            <Text style={[fonts.size_16, fonts.bold]}>{title}</Text>
            <View style={[layout.row, gutters.columnGap_5]}>
              {description && (
                <Text
                  style={[
                    fonts.size_12,
                    fonts.bold,
                    gutters.marginHorizontal_12,
                  ]}
                  numberOfLines={2}
                  lineBreakMode={'tail'}
                  textBreakStrategy={'highQuality'}>
                  {description}
                </Text>
              )}
            </View>
          </View>
          {!disableDetails && (
            <TouchableOpacity
              onPress={showDetails}
              style={[gutters.marginTop_5, gutters.marginRight_10]}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
              <EyeIcon height={moderateScale(20)} width={moderateScale(20)} />
            </TouchableOpacity>
          )}
        </View>
        <View style={[layout.row, layout.justifyBetween, layout.itemsEnd]}>
          <View style={gutters.marginHorizontal_12}>
            <DateTime date={date} fontColor={colors.primary} />
          </View>
        </View>
      </View>
    </Swipeable>
  );
};
export default ListItem;
