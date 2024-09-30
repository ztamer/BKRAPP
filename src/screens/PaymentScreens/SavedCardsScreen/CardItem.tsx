import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  DotIcon,
  MasterCardIcon,
  VisaCardIcon,
} from '@/components/atoms/Icons';
import { StyledEditIcon } from '@/components/atoms/Icons/styled-icons/StyledEditIcon';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { ISavedUserMasterCard } from '@/types/schemas/card';
import { rgba } from 'polished';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';

const paymentCard = {
  MASTERCARD: {
    Icon: MasterCardIcon,
    width: moderateScale(45),
    height: moderateScale(43),
  },
  VISA: {
    Icon: VisaCardIcon,
    width: moderateScale(65),
    height: moderateScale(23),
  },
};

interface CardItemProps extends ISavedUserMasterCard {
  openUpdateSheetHandler: ({
    cardLabel,
    hashedNumber,
  }: {
    cardLabel: string;
    hashedNumber: string;
  }) => () => void;
}

const CardItem = (props: CardItemProps) => {
  const { t } = useTranslation(['profile', 'common']);
  const {
    expiryDate,
    mastercardHashedNumber,
    holderName,
    brand,
    displayName,
    isDefault: isCardDefault,
    openUpdateSheetHandler,
  } = props;
  const { gutters, layout, fonts, colors, backgrounds, borders, images } =
    useTheme();
  const PaymentCard =
    paymentCard[(brand as keyof typeof paymentCard) ?? 'MASTERCARD'];
  return (
    <View
      style={[
        isCardDefault ? backgrounds.primaryLime : backgrounds.primaryLimeLight,
        borders.rounded_20,
        gutters.padding_15,
        layout.relative,
        {
          overflow: 'hidden',
        },
      ]}>
      <View style={[gutters.rowGap_40, layout.z10]}>
        <View style={[layout.row, layout.justifyBetween]}>
          <PaymentCard.Icon
            width={PaymentCard.width}
            height={PaymentCard.height}
          />
          <TouchableOpacity
            onPress={openUpdateSheetHandler({
              cardLabel: displayName || holderName,
              hashedNumber: mastercardHashedNumber,
            })}
            style={[backgrounds.light, gutters.padding_12, borders.rounded_50]}>
            <StyledEditIcon
              size={moderateScale(23)}
              strokeColor={colors.dark}
            />
          </TouchableOpacity>
        </View>
        <View style={[gutters.rowGap_10]}>
          <View style={[layout.rowHCenter, gutters.columnGap_8]}>
            <BaseText style={[fonts.bold, layout.flex_1]} numberOfLines={1}>
              {displayName || holderName}
            </BaseText>
            {isCardDefault && (
              <View
                style={[
                  backgrounds.primaryLimeDark,
                  borders.rounded_24,
                  gutters.paddingVertical_4,
                  gutters.paddingHorizontal_10,
                ]}>
                <BaseText
                  variant={TextVariant.M}
                  weight={TextWeight.Medium}
                  style={[fonts.primaryLime, { lineHeight: 16 }]}>
                  {t('default', { ns: 'common' })}
                </BaseText>
              </View>
            )}
          </View>
          <View style={[layout.rowHCenter, layout.justifyBetween]}>
            <View style={[layout.rowHCenter, gutters.columnGap_10]}>
              <View style={[layout.rowHCenter, gutters.columnGap_5]}>
                {Array.from({ length: 4 }).map((_, index) => (
                  <DotIcon
                    key={index}
                    width={moderateScale(10)}
                    height={moderateScale(10)}
                    color={rgba(colors.dark, 0.2)}
                  />
                ))}
              </View>
              <BaseText variant={TextVariant.XM} style={[fonts.bold]}>
                {mastercardHashedNumber?.slice(-4)}
              </BaseText>
            </View>

            <BaseText variant={TextVariant.XM} style={[fonts.bold]}>
              {expiryDate
                ? `${expiryDate.slice(0, 2)}/${expiryDate.slice(2)}`
                : 'N/A'}
            </BaseText>
          </View>
        </View>
      </View>
      {isCardDefault && (
        <View
          style={[
            layout.absolute,
            layout.right0,
            layout.top0,
            {
              height: moderateScale(120),
              width: moderateScale(90),
            },
          ]}>
          <ImageVariant
            source={images.defaultCardGrainy}
            resizeMode={'contain'}
            style={[layout.fullWidth, layout.fullHeight]}
          />
        </View>
      )}
    </View>
  );
};

export default CardItem;
