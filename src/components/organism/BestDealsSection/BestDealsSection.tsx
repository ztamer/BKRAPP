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
import { BEST_DEALS, EducationalOffer } from '@/__mocks__/home';
import { BaseButton } from '@/components/atoms';
import Pagination from '@/components/molecules/Pagination/pagination';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';

const CARD_HEIGHT = moderateScale(180);

type CheckNowProps = {
  onPress: () => void;
  data?: EducationalOffer[];
  showDetailsSection?: boolean;
  showPagination?: boolean;
  exploreMoreBtn?: boolean;
  style?: StyleProp<ViewStyle>[];
};

const BestDealsSection = ({
  onPress,
  data,
  showDetailsSection = true,
  showPagination = false,
  exploreMoreBtn = true,
  style,
}: CheckNowProps) => {
  const { fonts, gutters, layout, borders, backgrounds, images } = useTheme();
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const [dealsList, setDealsList] = useState<EducationalOffer[]>(
    data ?? BEST_DEALS,
  );
  const progressValue = useSharedValue<number>(0);
  const [progressIndex, setProgressIndex] = useState(0);
  const { t } = useTranslation(['common', 'home']);

  useEffect(() => {
    setDealsList(data ?? BEST_DEALS);
  }, [data]);

  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`best-deals-pagination-event-${item}`}
        style={[
          layout.flex_1,
          gutters.paddingVertical_12,
          gutters.paddingHorizontal_20,
        ]}>
        {dealsList && dealsList[item] && showDetailsSection && (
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
                    ? dealsList[item].titleAR
                    : dealsList[item].titleEN}
                </Text>
                <Text
                  style={[
                    fonts.textLight,
                    fonts.size_14,
                    layout.width70,
                    { lineHeight: moderateScale(24) },
                  ]}
                  numberOfLines={4}>
                  {i18next.language === Languages.AR
                    ? dealsList[item].descriptionAR
                    : dealsList[item].descriptionEN}
                </Text>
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
    <View style={[style]}>
      <View>
        <Carousel
          style={{ padding: 0, margin: 0 }}
          testID={TestIDs.CAROUSEL}
          ref={carouselRef}
          loop={false}
          width={Dim.getFullWidth()}
          height={CARD_HEIGHT + 20}
          defaultIndex={0}
          autoPlay={false}
          data={arrayOfNumbers(dealsList?.length ?? 0)}
          scrollAnimationDuration={50}
          renderItem={renderItem}
          mode={'parallax'}
          modeConfig={{
            parallaxScrollingScale: 1,
            parallaxScrollingOffset: 1,
          }}
          onScrollEnd={index => {
            if (index === dealsList.length - 1) {
              setProgressIndex(2);
            } else {
              setProgressIndex(index === 0 ? 0 : 1);
            }
          }}
          onProgressChange={(_, absoluteProgress) => {
            progressValue.value = absoluteProgress;
          }}
        />
      </View>

      {!!progressValue && showPagination && (
        <View style={[layout.row, layout.center]}>
          <Pagination progressIndex={progressIndex} />
        </View>
      )}
    </View>
  );
};

export default BestDealsSection;
