import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { BaseText, ImageVariant } from '@/components/atoms';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

interface IndexProps {
  message: string;
}

const Index = ({ message }: IndexProps) => {
  const { t } = useTranslation(['common']);
  const { layout, images } = useTheme();

  return (
    <View>
      <ImageVariant
        source={images.noDataFound}
        resizeMode={'contain'}
        style={[layout.itemsCenter]}
      />
      <BaseText
        variant={TextVariant.L}
        color={'accentDark'}
        weight={TextWeight.Bold}>
        {message ?? t('NO_DATA_FOUND', { ns: 'common' })}
      </BaseText>
    </View>
  );
};

export default Index;
