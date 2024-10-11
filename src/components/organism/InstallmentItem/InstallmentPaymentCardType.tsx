import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import { useTheme } from '@/theme';
import _images from '@/theme/images';
import React from 'react';
import { View } from 'react-native';

const cardTypes = _images().paymentMethods;

const InstallmentPaymentCardType = ({
  amountPaid,
  cardType = 'masterCard',
}: {
  amountPaid: number;
  cardType?: keyof typeof cardTypes;
}) => {
  const { layout, gutters, images, borders } = useTheme();
  return (
    <View style={[layout.row, gutters.columnGap_10, layout.itemsCenter]}>
      <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
        {formatCurrency(amountPaid)}
      </BaseText>
      <View
        style={[
          {
            width: moderateScale(40),
            height: moderateScale(40),
            padding: 2,
            borderWidth: 1,
          },
          borders.rounded_12,
          borders.primaryLight600,
        ]}>
        <ImageVariant
          style={[layout.fullWidth, layout.fullHeight]}
          source={images.paymentMethods[cardType]}
          resizeMode={'contain'}
        />
      </View>
    </View>
  );
};

export default InstallmentPaymentCardType;
