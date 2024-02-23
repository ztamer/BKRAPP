import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { arrayOfNumbers, isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { BaseButton } from '@/components/atoms';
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

const CARD_WIDTH = moderateScale(335);
const CARD_HEIGHT = moderateScale(190);
type CheckNowProps = {
  onPress: () => void;
  data?: EducationalOffer[];
  showDetailsSection?: boolean;
  exploreMoreBtn?: boolean;
};
const BestDealsSection = ({
  onPress,
  data,
  showDetailsSection = true,
  exploreMoreBtn = true,
}: CheckNowProps) => {
  const { common, fonts, gutters, layout, borders } = useTheme();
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
          { width: moderateScale(CARD_WIDTH - 20), height: CARD_HEIGHT },
        ]}>
        {dealsList && dealsList[item] && showDetailsSection && (
          <View
            testID={`${TestIDs.SHOW_DETAILS_SECTION}-${item}`}
            style={[
              common.backgroundTertiaryReset10,
              gutters.padding_16,
              layout.absolute,
              borders.rounded_20,
              isRTL && (layout.mirror as StyleProp<ViewStyle>),
            ]}>
            <Text style={[fonts.bold, fonts.size_24, fonts.textDark]}>
              {i18next.language === Languages.AR
                ? dealsList[item].titleAR
                : dealsList[item].titleEN}
            </Text>
            <Text style={fonts.textDark}>
              {i18next.language === Languages.AR
                ? dealsList[item].descriptionAR
                : dealsList[item].descriptionEN}
            </Text>
            {exploreMoreBtn && (
              <BaseButton
                label={t('common:SeeMore')}
                onPress={onPress}
                style={gutters.marginTop_14}
                labelStyle={fonts.size_14}
                width={moderateScale(85)}
                height={moderateScale(35)}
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
      {!!progressValue && (
        <View style={[layout.row, layout.itemsCenter]}>
          {arrayOfNumbers(dealsList?.length ?? 0).map(value => (
            <AnimatedDot
              key={`deals-pagination-dot-${value}`}
              index={value}
              style={{
                ...common.dotStyle,
                ...common.backgroundWhite,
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
