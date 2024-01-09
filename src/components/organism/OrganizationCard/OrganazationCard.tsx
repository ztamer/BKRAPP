import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { UniversityDataItem } from '@/__mocks__/simulator';
import { useTranslation } from 'react-i18next';

export const ILLUSTRATION_HEIGHT = moderateScale(215);
export const ILLUSTRATION_WIDTH = Dim.getHorizontalDimension(295);

type OrganizationCardProps = {
  item: UniversityDataItem;
  handleDetails: () => void;
};
const OrganizationCard = ({ item, handleDetails }: OrganizationCardProps) => {
  const { common, fonts, gutters, layout } = useTheme();
  const { t } = useTranslation(['loan']);
  return (
    <View
      style={[
        layout.row,
        gutters.columnGap_32,
        gutters.padding_10,
        gutters.paddingHorizontal_20,
        common.borderSecondaryReset,
        common.shadowSecondary,
        styles.container,
      ]}>
      <ImageVariant
        source={item.imagePath}
        style={[
          styles.image,
          common.roundBorder,
          gutters.marginTop_32,
          common.backgroundWhite,
        ]}
      />
      <View style={[layout.colVCenter, gutters.marginTop_32]}>
        <Text style={fonts.bold}>{item.title}</Text>
        <Text>
          {t('Starting_Price')}: {item.price}
        </Text>

        <BaseButton
          label={t('Check_Offer')}
          onPress={handleDetails}
          style={gutters.marginVertical_24}
          labelStyle={fonts.size_10}
          width={moderateScale(101)}
          height={moderateScale(25)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stethoscope_containerBg: {
    backgroundColor: 'rgba(162, 148, 117, 0.06)',
  },
  image: {
    width: Dim.getDimension(85),
    height: Dim.getDimension(81),
  },
  iconWrapper: {
    width: 40,
    height: 40,
  },
  iconContainer: {
    height: moderateScale(58),
    width: moderateScale(58),
  },
  illustration: {
    height: ILLUSTRATION_HEIGHT,
    width: ILLUSTRATION_WIDTH,
  },
  container: {
    height: moderateScale(150),
    width: moderateScale(350),
  },
});

export default OrganizationCard;
