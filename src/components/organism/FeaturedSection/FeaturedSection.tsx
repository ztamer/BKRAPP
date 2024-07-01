import React, { useState } from 'react';
import { ListRenderItem, FlatList, RefreshControl, View } from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { FEATURED, Featured } from '@/__mocks__/home';
import { DescribedIllustration } from '@/components/molecules';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { useTheme } from '@/theme';
import { toString } from 'lodash';

type FeaturedProps = {
  data: Featured[];
  onPress: (id: string) => void;
};
const FeaturedSection = ({ data, onPress }: FeaturedProps) => {
  const { t } = useTranslation('common');
  const [refreshing, setRefreshing] = useState(false);
  const { gutters } = useTheme();

  const handleEndReached = () => {
    // TO do fetch featured next
  };
  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshing(false);
  };
  const renderFeaturedItem: ListRenderItem<Featured> = ({ item }) => (
    <DescribedIllustration
      isDashboard
      key={item.id}
      navigateToDetails={() => {
        onPress(toString(item.id));
      }}
      descriptiveText={
        i18next.language === Languages.AR
          ? item.descriptionAR
          : item.descriptionEN
      }
    />
  );

  return (
    <View style={[gutters.marginVertical_10, gutters.rowGap_10]}>
      <BaseText
        variant={TextVariant.H2}
        weight={TextWeight.Bold}
        textAlign={'left'}>
        {t('Featured')}
      </BaseText>
      <FlatList
        data={data ?? FEATURED}
        renderItem={renderFeaturedItem}
        horizontal
        keyExtractor={item => `featured-${item.id}`}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => handleRefresh()}
            colors={['#0034AF']}
            tintColor={'#0034AF'}
          />
        }
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onEndReached={handleEndReached}
      />
    </View>
  );
};

export default FeaturedSection;
