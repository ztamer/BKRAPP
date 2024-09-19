import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { BaseText, ImageVariant } from '@/components/atoms';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';

interface IndexProps {
  message?: string;
}

const Index = ({ message }: IndexProps) => {
  const { t } = useTranslation(['common']);
  const { layout, images } = useTheme();

  return (
    <View style={[layout.colVCenter]}>
      <ImageVariant
        source={images.illustration.NoDataFound}
        resizeMode={'contain'}
        style={[
          layout.itemsCenter,
          { width: moderateScale(100), height: moderateScale(100) },
        ]}
      />
      <BaseText
        variant={TextVariant.H2}
        color={'primaryLimeDark'}
        weight={TextWeight.Bold}>
        {message ?? t('NO_DATA_FOUND', { ns: 'common' })}
      </BaseText>
    </View>
  );
};

export default Index;
