import React, { FC, useEffect, useRef, useState } from 'react';
import { DimensionValue, StyleProp, Text, View, ViewStyle } from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { arrayOfNumbers, isIOS } from '@/helpers/utils';
import { useTheme } from '@/theme';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import Animated, {
  Easing,
  FadeInRight,
  FadeOutRight,
  useSharedValue,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { TestIDs } from '@/enums/TestIDs';
import Pagination from '@/components/molecules/Pagination/pagination';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';
import { useDispatch, useSelector } from 'react-redux';
import { getOffersAction } from '@/store/localStore/lookups/action';
import {
  lookupLoadingSelector,
  offersListSelector,
} from '@/store/localStore/lookups/selectors';
import { Offers } from '@/types/schemas/lookups';
import RenderHTML from 'react-native-render-html';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { BaseButton } from '@/components/atoms';

const CARD_HEIGHT = moderateScale(180);

type CheckNowProps = {
  onPress: () => void;
  showDetailsSection?: boolean;
  showPagination?: boolean;
  exploreMoreBtn?: boolean;
  style?: StyleProp<ViewStyle>[];
};

const BestDealsSection: FC<CheckNowProps> = ({
  onPress,
  showDetailsSection = true,
  showPagination = false,
  exploreMoreBtn = true,
  style,
}) => {
  const dispatch = useDispatch();
  const { fonts, gutters, layout, borders, backgrounds, images, colors } =
    useTheme();
  const carouselRef = useRef<ICarouselInstance | null>(null);

  const progressValue = useSharedValue<number>(0);
  const [progressIndex, setProgressIndex] = useState(0);
  const { isRTL } = useLanguageOrientation();
  const { t } = useTranslation(['common', 'home']);

  const offersList: Offers | [] = useSelector(offersListSelector) ?? [];
  const isOffersListLoading: boolean = useSelector(lookupLoadingSelector);

  useEffect(() => {
    dispatch(getOffersAction());
  }, []);

  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`best-deals-pagination-event-${item}`}
        style={[
          layout.flex_1,
          gutters.paddingHorizontal_20,
          isRTL && { transform: [{ scaleX: -1 }] },
        ]}>
        {offersList && offersList[item] && showDetailsSection && (
          <View
            testID={`${TestIDs.SHOW_DETAILS_SECTION}-${item}`}
            style={[
              backgrounds.primary,
              layout.fullHeight,
              borders.rounded_16,
              isRTL && { flexDirection: 'row-reverse' },
            ]}>
            <ImageVariant
              source={images.common.offerImg}
              resizeMode={'contain'}
              style={[
                layout.fullHeight,
                layout.absolute,
                layout.top0,
                layout.right0,
              ]}
            />
            <View
              style={[
                layout.justifyBetween,
                layout.fullHeight,
                gutters.paddingVertical_12,
                gutters.paddingHorizontal_16,
                isRTL && { alignItems: 'flex-end' },
              ]}>
              <View style={[layout.justifyBetween, { columnGap: 8 }]}>
                <Text
                  style={[
                    fonts.bold,
                    fonts.size_18,
                    fonts.textLight,
                    { lineHeight: moderateScale(32) },
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}>
                  {isRTL
                    ? offersList[item].title?.ar
                    : offersList[item].title?.en}
                </Text>
                <RenderHTML
                  baseStyle={{
                    color: colors.light,
                    fontSize: moderateScale(14),
                    lineHeight: moderateScale(24),
                    fontFamily: 'IBMPlexSans-Regular',
                    width: '73%',
                    textAlign: isRTL ? 'right' : 'left',
                    alignSelf: isRTL ? 'flex-end' : 'flex-start',
                    height: isIOS ? '100%' : moderateScale(74),
                  }}
                  defaultTextProps={{
                    numberOfLines: 3,
                    ellipsizeMode: 'tail',
                  }}
                  contentWidth={Dim.getFullWidth() - 40}
                  source={{
                    html: isRTL
                      ? offersList[item].details?.ar
                      : offersList[item].details?.en,
                  }}
                />
              </View>
              {exploreMoreBtn ? (
                <BaseButton
                  style={[backgrounds.primaryLight]}
                  labelStyle={[fonts.textPrimary]}
                  label={t('common:SeeMore')}
                  light
                  onPress={onPress}
                />
              ) : (
                <View
                  style={{
                    width: moderateScale(100),
                    height: moderateScale(48),
                  }}
                />
              )}
            </View>
          </View>
        )}
      </View>
    );
  };

  if (isOffersListLoading) {
    return (
      <View style={[borders.rounded_24, gutters.padding_30]}>
        <SkeletonCard
          height={moderateScale(150)}
          width={layout.fullWidth as unknown as DimensionValue}
        />
        <View
          style={[layout.row, layout.justifyCenter, gutters.marginVertical_10]}>
          <SkeletonCard
            height={moderateScale(30)}
            width={moderateScale(30)}
            style={gutters.marginHorizontal_5}
          />
          <SkeletonCard
            height={moderateScale(30)}
            width={moderateScale(30)}
            style={gutters.marginHorizontal_5}
          />
          <SkeletonCard
            height={moderateScale(30)}
            width={moderateScale(30)}
            style={gutters.marginHorizontal_5}
          />
        </View>
      </View>
    );
  }

  if (offersList?.length > 0) {
    return (
      <Animated.View
        style={[style]}
        entering={FadeInRight.delay(100)
          .duration(300)
          .easing(Easing.inOut(Easing.quad))}
        exiting={FadeOutRight.delay(100)
          .duration(300)
          .easing(Easing.inOut(Easing.quad))}>
        <View>
          <Carousel
            testID={TestIDs.CAROUSEL}
            ref={carouselRef}
            loop={false}
            width={Dim.getFullWidth()}
            height={CARD_HEIGHT}
            defaultIndex={0}
            autoPlay={false}
            data={arrayOfNumbers(offersList?.length ?? 0)}
            scrollAnimationDuration={50}
            renderItem={renderItem}
            mode={'parallax'}
            modeConfig={{
              parallaxScrollingScale: 1,
              parallaxScrollingOffset: 1,
            }}
            style={{
              padding: 0,
              margin: 0,
              flexDirection: isRTL ? 'row-reverse' : 'row',
              transform: isRTL ? [{ scaleX: -1 }] : [{ scaleX: 1 }],
            }}
            onScrollEnd={index => {
              if (offersList.length <= 2) {
                setProgressIndex(index);
              } else {
                setProgressIndex(
                  // eslint-disable-next-line no-nested-ternary
                  index === 0 ? 0 : index === offersList.length - 1 ? 2 : 1,
                );
              }
            }}
            onProgressChange={(_, absoluteProgress) => {
              progressValue.value = absoluteProgress;
            }}
          />
        </View>

        {!!progressValue && showPagination && (
          <View style={[layout.row, layout.center, gutters.marginTop_12]}>
            <Pagination
              progressIndex={progressIndex}
              paginationLength={offersList?.length ?? 0}
            />
          </View>
        )}
      </Animated.View>
    );
  }

  return null;
};

export default BestDealsSection;
