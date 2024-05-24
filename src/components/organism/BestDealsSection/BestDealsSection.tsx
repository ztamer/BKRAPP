import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { moderateScale } from '@/helpers/dim';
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
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';

const CARD_WIDTH = moderateScale(350);
const CARD_HEIGHT = moderateScale(180);
type CheckNowProps = {
  onPress: () => void;
  data?: EducationalOffer[];
  showDetailsSection?: boolean;
  showPagination?: boolean;
  exploreMoreBtn?: boolean;
};
const BestDealsSection = ({
  onPress,
  data,
  showDetailsSection = true,
  showPagination = false,
  exploreMoreBtn = true,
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
    if (data) {
      setDealsList(data);
    } else {
      setDealsList(BEST_DEALS);
    }
  }, [data]);

  useEffect(() => {
    if (data) {
      setDealsList(data);
    } else {
      setDealsList(BEST_DEALS);
    }
  }, [data]);
  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`best-deals-pagination-event-${item}`}
        style={[
          layout.itemsCenter,
          { width: moderateScale(CARD_WIDTH), height: CARD_HEIGHT },
        ]}>
        {dealsList && dealsList[item] && showDetailsSection && (
          <View
            testID={`${TestIDs.SHOW_DETAILS_SECTION}-${item}`}
            style={[
              backgrounds.primary,
              gutters.padding_16,
              layout.absolute,
              layout.fullWidth,
              layout.fullHeight,
              gutters.rowGap_14,
              borders.rounded_16,
              isRTL && (layout.mirror as StyleProp<ViewStyle>),
            ]}>
            <View style={[layout.width70]}>
              <Text style={[fonts.bold, fonts.size_18, fonts.textLight]}>
                {i18next.language === Languages.AR
                  ? dealsList[item].titleAR
                  : dealsList[item].titleEN}
              </Text>
              <Text style={[fonts.textLight, fonts.size_14]}>
                {i18next.language === Languages.AR
                  ? dealsList[item].descriptionAR
                  : dealsList[item].descriptionEN}
              </Text>
            </View>
            <ImageVariant
              source={images.common.offerImg}
              style={{
                objectFit: 'contain',
                position: 'absolute',
                right: -20,
                bottom: 0,
                height: CARD_HEIGHT,
              }}
            />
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
        )}
      </View>
    );
  };
  return (
    <>
      <Carousel
        testID={TestIDs.CAROUSEL}
        ref={carouselRef}
        loop={false}
        width={CARD_WIDTH}
        height={CARD_HEIGHT + 20}
        style={[layout.itemsCenter]}
        defaultIndex={0}
        autoPlay={false}
        data={arrayOfNumbers(dealsList?.length ?? 0)}
        scrollAnimationDuration={50}
        renderItem={renderItem}
        mode={'parallax'}
        modeConfig={{
          parallaxScrollingScale: 0.9,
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
      {!!progressValue && showPagination && (
        <View style={[layout.row, layout.center, { gap: 10 }]}>
          {arrayOfNumbers(3).map(value => (
            <View style={[layout.relative, { width: 32 }]} key={value}>
              <ImageVariant
                source={images.common.slider_dot_active}
                style={{
                  width: 32,
                  height: 18,
                  position: 'absolute',
                  top: 7,
                  left: 0,
                  opacity: progressIndex === value ? 1 : 0,
                }}
                resizeMode={'contain'}
              />
              <ImageVariant
                source={images.common.slider_dot}
                style={{ width: 32 }}
                resizeMode={'contain'}
              />
            </View>
          ))}
        </View>
      )}
    </>
  );
};
export default BestDealsSection;
