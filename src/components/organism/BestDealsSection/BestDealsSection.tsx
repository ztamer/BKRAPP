import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { arrayOfNumbers, isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import AnimatedDot from '@/components/atoms/AnimatedDot';
import { useSharedValue } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { TestIDs } from '@/enums/TestIDs';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';
import { BEST_DEALS, EducationalOffer } from '@/__mocks__/home';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { LabeledIcon } from '@/components/molecules';

const CARD_WIDTH = moderateScale(315);
const CARD_HEIGHT = moderateScale(150);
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
  const { common, fonts, gutters, layout, borders, backgrounds } = useTheme();
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const [dealsList, setDealsList] = useState<EducationalOffer[]>(
    data ?? BEST_DEALS,
  );
  const progressValue = useSharedValue<number>(0);
  const { t } = useTranslation(['common', 'home']);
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
              backgrounds.light,
              gutters.padding_16,
              layout.absolute,
              gutters.rowGap_14,
              borders.rounded_16,
              isRTL && (layout.mirror as StyleProp<ViewStyle>),
            ]}>
            <Text style={[fonts.bold, fonts.size_18, fonts.textDark]}>
              {i18next.language === Languages.AR
                ? dealsList[item].titleAR
                : dealsList[item].titleEN}
            </Text>
            <Text style={[fonts.textDark, fonts.size_14]}>
              {i18next.language === Languages.AR
                ? dealsList[item].descriptionAR
                : dealsList[item].descriptionEN}
            </Text>
            {exploreMoreBtn && (
              <LabeledIcon
                style={layout.selfStart}
                rightIcon={
                  <ArrowLineIcon
                    width={moderateScale(20)}
                    height={moderateScale(20)}
                  />
                }
                underlineLabel
                label={t('common:SeeMore')}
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
        height={CARD_HEIGHT}
        style={[layout.itemsCenter]}
        defaultIndex={0}
        autoPlay={false}
        data={arrayOfNumbers(dealsList?.length ?? 0)}
        scrollAnimationDuration={800}
        renderItem={renderItem}
        mode={'parallax'}
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 1,
        }}
        onProgressChange={(_, absoluteProgress) => {
          progressValue.value = absoluteProgress;
        }}
      />
      {!!progressValue && showPagination && (
        <View style={[layout.row, layout.center]}>
          {arrayOfNumbers(dealsList?.length ?? 0).map(value => (
            <AnimatedDot
              key={`deals-pagination-dot-${value}`}
              index={value}
              style={{
                ...common.dotStyle,
              }}
              progress={progressValue}
              scaleDots
              testID={`${TestIDs.DOT_PREFIX}-${value}`}
            />
          ))}
        </View>
      )}
    </>
  );
};
export default BestDealsSection;
