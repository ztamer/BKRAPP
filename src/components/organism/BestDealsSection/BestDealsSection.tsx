import React, { useRef } from 'react';
import {
  ImageBackground,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Dim, moderateScale } from '@/helpers/dim';
import { arrayOfNumbers, isRTL } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { BaseButton } from '@/components/atoms';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import AnimatedDot from '@/components/atoms/AnimatedDot';
import { useSharedValue } from 'react-native-reanimated';
import { BEST_DEALS } from '@/__mocks__/home';
import { useTranslation } from 'react-i18next';
import { TestIDs } from '@/enums/TestIDs';

const CARD_WIDTH = Dim.getHorizontalDimension(335);
const CARD_HEIGHT = Dim.getDimension(184);
type CheckNowProps = {
  onPress: () => void;
  showDetailsSection?: boolean;
};
const BestDealsSection = ({
  onPress,
  showDetailsSection = true,
}: CheckNowProps) => {
  const { common, fonts, gutters, layout } = useTheme();
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const progressValue = useSharedValue<number>(0);
  const { t } = useTranslation(['common', 'home']);
  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`best-deals-pagination-event-${item}`}
        style={[layout.itemsCenter]}>
        {BEST_DEALS && BEST_DEALS[item] && (
          <ImageBackground
            resizeMode={'contain'}
            source={BEST_DEALS[item].imagePath}
            style={[
              styles.illustration,
              common.roundedBox20,
              gutters.marginHorizontal_10,
              gutters.marginVertical_5,
              isRTL && (layout.mirror as StyleProp<ViewStyle>),
            ]}>
            {showDetailsSection && (
              <View
                testID={TestIDs.SHOW_DETAILS_SECTION}
                style={[
                  layout.absolute,
                  { left: moderateScale(45), top: moderateScale(30) },
                  isRTL && (layout.mirror as StyleProp<ViewStyle>),
                  { right: moderateScale(45) },
                ]}>
                <Text style={[fonts.bold, fonts.size_24]}>
                  {BEST_DEALS[item].rate}
                </Text>
                <Text>Best Deal on</Text>
                <Text>{BEST_DEALS[item].category}</Text>
                <BaseButton
                  label={t('common:SeeMore')}
                  onPress={onPress}
                  style={gutters.marginTop_24}
                  labelStyle={fonts.size_14}
                  width={Dim.getHorizontalDimension(85)}
                  height={Dim.getDimension(35)}
                />
              </View>
            )}
          </ImageBackground>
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
        data={arrayOfNumbers(BEST_DEALS?.length ?? 0)}
        scrollAnimationDuration={800}
        renderItem={renderItem}
        snapEnabled
        mode={'parallax'}
        modeConfig={{
          parallaxScrollingScale: 0.99,
          parallaxScrollingOffset: 0,
        }}
        onProgressChange={(_, absoluteProgress) => {
          progressValue.value = absoluteProgress;
        }}
      />
      {!!progressValue && (
        <View
          style={[
            layout.row,
            common.paginationItem,
            gutters.marginVertical_12,
            layout.itemsCenter,
          ]}>
          {arrayOfNumbers(BEST_DEALS?.length ?? 0).map(value => (
            <AnimatedDot
              key={`deals-pagination-dot-${value}`}
              index={value}
              style={{ ...common.dotStyle, ...common.backgroundWhite }}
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

const styles = StyleSheet.create({
  stethoscope_containerBg: {
    backgroundColor: 'rgba(162, 148, 117, 0.06)',
  },
  iconWrapper: {
    width: 40,
    height: 40,
  },
  iconContainer: {
    height: moderateScale(58),
    width: moderateScale(58),
  },
  illustration: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
  },
  illustrationContainer: {
    height: moderateScale(235),
    width: moderateScale(320),
  },
});

export default BestDealsSection;
