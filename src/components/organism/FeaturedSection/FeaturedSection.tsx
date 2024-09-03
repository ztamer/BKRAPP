import React, { useEffect } from 'react';
import {
  ListRenderItem,
  FlatList,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { DescribedIllustration } from '@/components/molecules';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getFeaturedAction } from '@/store/localStore/merchantStore/action';
import {
  getFeaturedSelector,
  getMerchantLoaderSelector,
} from '@/store/localStore/merchantStore/selectors';
import { SkeltonCard } from '@/components/atoms/Skeleton/SkeltonCard';
import { moderateScale } from '@/helpers/dim';
import { Direction } from '@/components/molecules/Cards/DescribedIllustration';

type FeaturedProps = {
  onPress: (item: any) => void;
  style?: StyleProp<ViewStyle>;
};
const FeaturedSection = ({ onPress, style }: FeaturedProps) => {
  const { t } = useTranslation('common');
  const dispatch = useDispatch();
  const features: any = useSelector(getFeaturedSelector);

  const featuresLoading = useSelector(getMerchantLoaderSelector);
  const { gutters } = useTheme();

  useEffect(() => {
    dispatch(getFeaturedAction({ pageable: false }));
  }, []);

  const handleEndReached = () => {};

  const renderFeaturedItem: ListRenderItem<any> = ({ item }) => (
    <DescribedIllustration
      direction={Direction.HORIZONTAL}
      key={item.id}
      item={item}
      navigateToDetails={() => {
        onPress(item);
      }}
    />
  );

  return (
    <View style={[gutters.marginVertical_10, gutters.rowGap_10, style]}>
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
        style={{ paddingVertical: moderateScale(10) }}
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        keyExtractor={(item: any) => `featured-${item.id}`}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        onEndReached={handleEndReached}
        ListEmptyComponent={() => {
          if (featuresLoading) {
            return (
              <>
                <SkeltonCard
                  width={moderateScale(200)}
                  height={moderateScale(50)}
                  style={styles.skeleton}
                />
                <SkeltonCard
                  width={moderateScale(200)}
                  height={moderateScale(50)}
                  style={styles.skeleton}
                />
                <SkeltonCard
                  width={moderateScale(200)}
                  height={moderateScale(50)}
                  style={styles.skeleton}
                />
              </>
            );
          }
          return null;
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    marginHorizontal: 5,
    padding: 5,
    borderRadius: 16,
    margin: 10,
  },
});

export default FeaturedSection;
