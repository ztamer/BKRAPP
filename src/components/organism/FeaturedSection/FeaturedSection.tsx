import React, { useState, useEffect } from 'react';
import { ListRenderItem, FlatList, RefreshControl, View } from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { DescribedIllustration } from '@/components/molecules';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { useTheme } from '@/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getFeaturedAction } from '@/store/localStore/merchantStore/action';
import { getFeaturedSelector } from '@/store/localStore/merchantStore/selectors';

type FeaturedProps = {
  onPress: (item: any) => void;
};
const FeaturedSection = ({ onPress }: FeaturedProps) => {
  const { t } = useTranslation('common');
  const [refreshing, setRefreshing] = useState(false);
  const { gutters } = useTheme();
  const dispatch = useDispatch();
  const features: any = useSelector(getFeaturedSelector);

  useEffect(() => {
    dispatch(getFeaturedAction({ pageable: false }));
  }, []);

  const handleEndReached = () => {
    // TO do fetch featured next
  };
  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshing(false);
  };
  const renderFeaturedItem: ListRenderItem<any> = ({ item }) => (
    <DescribedIllustration
      isDashboard
      key={item.id}
      item={item}
      navigateToDetails={() => {
        onPress(item);
      }}
      descriptiveText={
        i18next.language === Languages.AR
          ? item.branchNameAr
          : item.branchNameEn
      }
    />
  );

  return (
    <View style={[gutters.marginVertical_10, gutters.rowGap_10]}>
      <BaseText
        variant={TextVariant.XL}
        weight={TextWeight.Bold}
        textAlign={'left'}>
        {t('Featured')}
      </BaseText>
      <FlatList
        data={features?.content ?? []}
        renderItem={renderFeaturedItem}
        horizontal
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        keyExtractor={(item: any) => `featured-${item.id}`}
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
