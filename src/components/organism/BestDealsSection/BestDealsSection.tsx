import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { arrayOfNumbers, isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { TestIDs } from '@/enums/TestIDs';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';
import { BaseButton } from '@/components/atoms';
import Pagination from '@/components/molecules/Pagination/pagination';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';
import { useDispatch, useSelector } from 'react-redux';
import { getOffersAction } from '@/store/localStore/lookups/action';
import { offersListSelector } from '@/store/localStore/lookups/selectors';
import { Offers } from '@/types/schemas/lookups';
import RenderHTML from 'react-native-render-html';

const CARD_HEIGHT = moderateScale(180);

type CheckNowProps = {
  onPress: () => void;
  showDetailsSection?: boolean;
  showPagination?: boolean;
  exploreMoreBtn?: boolean;
  style?: StyleProp<ViewStyle>[];
};

const BestDealsSection = ({
  onPress,
  showDetailsSection = true,
  showPagination = false,
  exploreMoreBtn = true,
  style,
}: CheckNowProps) => {
  const dispatch = useDispatch();
  const { fonts, gutters, layout, borders, backgrounds, images, colors } =
    useTheme();
  const carouselRef = useRef<ICarouselInstance | null>(null);

  const progressValue = useSharedValue<number>(0);
  const [progressIndex, setProgressIndex] = useState(0);
  const { t } = useTranslation(['common', 'home']);

  const offersList: Offers | [] = useSelector(offersListSelector) ?? [];

  useEffect(() => {
    dispatch(getOffersAction());
  }, []);

  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`best-deals-pagination-event-${item}`}
        style={[layout.flex_1, gutters.paddingHorizontal_20]}>
        {offersList && offersList[item] && showDetailsSection && (
          <View
            testID={`${TestIDs.SHOW_DETAILS_SECTION}-${item}`}
            style={[
              backgrounds.primary,
              layout.fullHeight,
              borders.rounded_16,

              isRTL && (layout.mirror as StyleProp<ViewStyle>),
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
              ]}>
              <View style={[layout.justifyBetween, { columnGap: 8 }]}>
                <Text
                  style={[
                    fonts.bold,
                    fonts.size_18,
                    fonts.textLight,
                    { lineHeight: moderateScale(32) },
                  ]}>
                  {i18next.language === Languages.AR
                    ? offersList[item].title?.ar
                    : offersList[item].title?.en}
                </Text>
                <RenderHTML
                  baseStyle={{
                    color: colors.light,
                    fontSize: moderateScale(14),
                    lineHeight: moderateScale(24),
                    fontFamily: 'IBMPlexSans-Regular',
                    textAlign: 'left',
                    width: '73%',
                    height: moderateScale(74),
                  }}
                  contentWidth={Dim.getFullWidth() - 40}
                  source={{
                    html:
                      i18next.language === Languages.AR
                        ? offersList[item].details?.ar
                        : offersList[item].details?.en,
                  }}
                />
              </View>
              {exploreMoreBtn && (
                <BaseButton
                  style={[backgrounds.primaryLight]}
                  labelStyle={[fonts.textPrimary]}
                  label={t('common:SeeMore')}
                  light
                  onPress={onPress}
                />
              )}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    offersList?.length > 0 && (
      <View style={[style]}>
        <View>
          <Carousel
            style={{ padding: 0, margin: 0 }}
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
      </View>
    )
  );
};

export default BestDealsSection;
