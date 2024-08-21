import React from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import { isRTL } from '@/helpers/utils';
import { ArrowLineIcon, DeleteBinIcon } from '@/components/atoms/Icons';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { Loan } from '@/types/schemas/loan';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import moment from 'moment-timezone';
import Stepper from '@/components/molecules/Stepper';

type AnimatedInterpolation = ReturnType<Animated.Value['interpolate']>;

type ListItemProps = {
  disableSwipe?: boolean;
  item: Loan;
  deleteItem?: () => void;
  showDetails?: () => void;
  disableDetails?: boolean;
  stepper?: any;
};
export const LIST_ITEM_HEIGHT = Dim.getDimension(200);
const SIDE_BUTTON_WIDTH = Dim.getHorizontalDimension(70);
const ListItem = ({
  deleteItem,
  item,
  disableSwipe,
  disableDetails,
  showDetails,
  stepper,
}: ListItemProps) => {
  const { layout, fonts, backgrounds, gutters, borders, common } = useTheme();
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
            borders.rounded_8,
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
          borders.rounded_20,
          backgrounds.light,
          styles.container,
          { height: LIST_ITEM_HEIGHT },
          layout.justifyBetween,
          gutters.padding_10,
          gutters.marginHorizontal_15,
          layout.crop,
        ]}>
        <View style={[layout.col, gutters.rowGap_10, layout.justifyBetween]}>
          <View
            style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
            <BaseText variant={TextVariant.M}>Loan #{item.id}</BaseText>
            <BaseText variant={TextVariant.M} style={[fonts.bold]}>
              Due in 8d
            </BaseText>
          </View>
          <View style={[layout.col, layout.justifyBetween]}>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.H3}>
                EGP{item.approvedAmount}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {moment(item.bookingDate).format('DD MMM YYYY')}
              </BaseText>
            </View>
            <View
              style={[layout.row, gutters.columnGap_5, layout.justifyBetween]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Due amount
              </BaseText>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                Due date
              </BaseText>
            </View>
          </View>

          {/* <View style={[gutters.marginBottom_40,]}>
            <Slider
              initialValue={3}
              max={6}
              min={1}
              width={moderateScale(330)}
              onChange={newVal => console.log(newVal.value)}
            />
          </View> */}
        </View>
        <View>
          <Stepper steps={stepper} width={48} />
          <Text
            style={[
              gutters.paddingTop_5,
              { textAlign: 'left', color: '#565656' },
            ]}>
            <Text style={{ fontWeight: 'bold', color: '#2C2C2C' }}>3 of 6</Text>{' '}
            installments paid (16,800 EGP/mo.)
          </Text>
        </View>

        {!disableDetails && (
          <TouchableOpacity
            onPress={showDetails}
            style={[layout.row, gutters.columnGap_5]}>
            <BaseText
              variant={TextVariant.M}
              style={[fonts.bold, { color: fonts.textPrimary.color }]}>
              Loan Details
            </BaseText>
            <ArrowLineIcon
              width={moderateScale(22)}
              height={moderateScale(22)}
              fill={fonts.textPrimary.color}
            />
          </TouchableOpacity>
        )}
        {/* <View style={[layout.row, layout.justifyBetween, layout.itemsEnd]}>
        </View> */}
      </View>
      <View
        style={[common.dividerLarge, gutters.marginTop_20, layout.fullWidth]}
      />
    </Swipeable>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: 3,
    shadowColor: '#006A73',
    shadowOffset: { width: 0, height: 28 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 5,
  },
});
export default ListItem;
