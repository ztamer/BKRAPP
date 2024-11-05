import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { DescribedIllustration } from '@/components/molecules';
import { Direction } from '@/components/molecules/Cards/DescribedIllustration';
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { getFeaturedAction } from '@/store/localStore/merchantStore/action';
import {
  getFeaturedSelector,
  getMerchantLoaderSelector,
} from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  ListRenderItem,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Animated, {
  Easing,
  FadeInLeft,
  FadeOutLeft,
} from 'react-native-reanimated';

type FeaturedProps = {
  onPress: (item: any) => void;
  style?: StyleProp<ViewStyle>;
};

const FeaturedSection = ({ onPress, style }: FeaturedProps) => {
  const { t } = useTranslation('common');
  const dispatch = useDispatch();
  const { gutters } = useTheme();

  const features: any = useSelector(getFeaturedSelector);
  const featuresLoading = useSelector(getMerchantLoaderSelector);

  const { isRTL } = useLanguageOrientation();

  useFocusEffect(
    useCallback(() => {
      dispatch(getFeaturedAction({ pageable: false }));
    }, []),
  );

  const handleEndReached = () => {};

  const renderFeaturedItem: ListRenderItem<any> = ({ item }) => (
    <Animated.View
      entering={FadeInLeft.delay(300)
        .duration(300)
        .easing(Easing.inOut(Easing.quad))}
      exiting={FadeOutLeft.delay(300)
        .duration(300)
        .easing(Easing.inOut(Easing.quad))}>
      <DescribedIllustration
        direction={Direction.HORIZONTAL}
        key={item.id}
        item={item}
        navigateToDetails={() => {
          onPress(item);
        }}
      />
    </Animated.View>
  );

  if (!features && !featuresLoading) return null;

  return (
    <View>
      <View
        style={[
          style,
          {
            marginBottom: Dim.getDimension(20),
            alignSelf: !isRTL ? 'flex-start' : 'flex-end',
          },
        ]}>
        <BaseText
          variant={TextVariant.XL}
          weight={TextWeight.Bold}
          textAlign={isRTL ? 'right' : 'left'}>
          {t('Featured')}
        </BaseText>
      </View>
      <View style={[gutters.marginLeft_20]}>
        <FlatList
          data={features?.content ?? []}
          renderItem={renderFeaturedItem}
          horizontal
          inverted={isRTL}
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          keyExtractor={(item: any) => `featured-${item.id}`}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          onEndReached={handleEndReached}
          ListEmptyComponent={() => {
            if (featuresLoading) {
              return (
                <>
                  <SkeletonCard
                    width={moderateScale(200)}
                    height={moderateScale(50)}
                    style={styles.skeleton}
                  />
                  <SkeletonCard
                    width={moderateScale(200)}
                    height={moderateScale(50)}
                    style={styles.skeleton}
                  />
                  <SkeletonCard
                    width={moderateScale(200)}
                    height={moderateScale(50)}
                    style={styles.skeleton}
                  />
                </>
              );
            }
            return null;
          }}
          contentContainerStyle={{ paddingBottom: 5 }}
        />
      </View>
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
