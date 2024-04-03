import React from 'react';
import { Animated, TouchableOpacity, View } from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import { isRTL } from '@/helpers/utils';
import { DeleteBinIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { Loan } from '@/types/schemas/loan';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { Slider } from '@/components/organism';
import moment from 'moment-timezone';

type AnimatedInterpolation = ReturnType<Animated.Value['interpolate']>;

type ListItemProps = {
  disableSwipe?: boolean;
  item: Loan;
  deleteItem?: () => void;
  showDetails?: () => void;
  disableDetails?: boolean;
};
export const LIST_ITEM_HEIGHT = Dim.getDimension(175);
const SIDE_BUTTON_WIDTH = Dim.getHorizontalDimension(70);
const ListItem = ({
  deleteItem,
  item,
  disableSwipe,
  disableDetails,
  showDetails,
}: ListItemProps) => {
  const { layout, fonts, backgrounds, gutters, common } = useTheme();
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
          common.backgroundWhite,
          { height: LIST_ITEM_HEIGHT },
          layout.justifyBetween,
          gutters.padding_10,
          layout.crop,
        ]}>
        <View style={[layout.shrink, gutters.rowGap_10]}>
          <BaseText variant={TextVariant.S} color={'gray200'}>
            Loan #{item.id}
          </BaseText>
          <View
            style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
            <BaseText variant={TextVariant.M}>
              {moment(item.bookingDate).format('DD MMM YYYY')}
            </BaseText>
            <BaseText variant={TextVariant.M}>
              EGP{item.approvedAmount}
            </BaseText>
          </View>
          <View
            style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
            <BaseText variant={TextVariant.M} color={'gray200'}>
              Upcoming due date
            </BaseText>
            <BaseText variant={TextVariant.M} color={'gray200'}>
              Amount to pay
            </BaseText>
          </View>
          <View style={{ height: moderateScale(10) }}>
            <Slider
              initialValue={3}
              max={6}
              min={1}
              displayTracker={false}
              width={moderateScale(330)}
              onChange={newVal => console.log(newVal.value)}
            />
          </View>
        </View>
        <View style={[layout.row, layout.justifyBetween, layout.itemsEnd]}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            3 of 6 installments paid
          </BaseText>
          {!disableDetails && (
            <TouchableOpacity onPress={showDetails}>
              <BaseText
                variant={TextVariant.M}
                textAlign={'right'}
                style={fonts.textUnderLine}>
                View details
              </BaseText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Swipeable>
  );
};
export default ListItem;
