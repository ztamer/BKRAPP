import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '../../components/atoms/ImageVariant/ImageVariant';

const UnderConstruction = () => {
  const { t } = useTranslation('common');
  const { fonts, gutters, layout, images } = useTheme();

  return (
    <ScrollView
      style={layout.flex_1}
      contentContainerStyle={[
        layout.fullWidth,
        layout.fullHeight,
        layout.colCenter,
        layout.justifyBetween,
      ]}>
      <View
        style={[
          layout.flex_1,
          layout.relative,
          layout.fullWidth,
          layout.fullHeight,
          layout.justifyAround,
          layout.itemsCenter,
        ]}>
        <View style={[layout.center, layout.flex_1]}>
          <ImageVariant
            source={images.underConstruction}
            resizeMode={'contain'}
            style={[layout.z1, layout.flex_1, layout.itemsCenter]}
          />
          <Text
            style={[
              fonts.bold,
              fonts.size_18,
              fonts.alignCenter,
              gutters.marginTop_16,
            ]}>
            {t('Not_implemented_yet')}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default UnderConstruction;
