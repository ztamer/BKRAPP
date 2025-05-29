import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import { Dim, moderateScale } from '@/helpers/dim';
import Animated, {
  SlideInLeft,
  SlideInRight,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types/navigation';
import useTheme from '@/theme/hooks/useTheme';
import { arrayOfNumbers } from '@/helpers/utils';
import { Pages } from '@/enums/Pages';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { ImageVariant, BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import { Languages } from '@/enums/Languages';
import { BaseHeader } from '@/components/molecules';
import Pagination from '@/components/molecules/Pagination/pagination';
import { NextArrowIcon, BackArrowIcon } from '@/components/atoms/Icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

export type TipsScreenNavigationProp = StackNavigationProp<
  OnboardingStackParamList,
  Pages.TIPS_SCREEN
>;

function TipsScreen() {
  const { layout, gutters, fonts, images, backgrounds, colors } = useTheme();
  const [, setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);
  const { t } = useTranslation(['common', 'welcome']);
  const { isRTL } = useLanguageOrientation();
  const progressValue = useSharedValue<number>(0);

  const carouselRef = useRef<ICarouselInstance | null>(null);
  const textCarouselRef = useRef<ICarouselInstance | null>(null);
  const previousIndex = useRef(0);

  const [progressIndex, setProgressIndex] = useState(0);
  const [enteringAnimation, setEnteringAnimation] = useState(() => SlideInLeft);

  const TIPS_DATA = [
    {
      id: 1,
      imagePath: images.tips.tip_1,
      imageContentPath: images.tips.illustration_tip_1,
      title: t('welcome:tips.1.title'),
      description: t('welcome:tips.1.description'),
      titleAR: t('welcome:tips.1.title'),
      descriptionAR: t('welcome:tips.1.description'),
    },
    {
      id: 2,
      imagePath: images.tips.tip_2,
      imageContentPath: images.tips.illustration_tip_2,
      title: t('welcome:tips.2.title'),
      description: t('welcome:tips.2.description'),
      titleAR: t('welcome:tips.2.title'),
      descriptionAR: t('welcome:tips.2.description'),
    },
    {
      id: 3,
      imagePath: images.tips.tip_3,
      imageContentPath: images.tips.illustration_tip_3,
      title: t('welcome:tips.3.title'),
      description: t('welcome:tips.3.description'),
      titleAR: t('welcome:tips.3.title'),
      descriptionAR: t('welcome:tips.3.description'),
    },
  ];

  const handleButtonPress = () => {
    if (progressIndex === 2) {
      setOnBoarding(true);
    } else {
      carouselRef.current?.scrollTo({ index: progressIndex + 1 });
    }
  };

  const handleButtonBackPress = () => {
    carouselRef.current?.scrollTo({ index: progressIndex - 1 });
  };

  const RenderText = ({ item }: { item: number }) => {
    return (
      <Animated.View
        style={[layout.center, gutters.paddingHorizontal_20]}
        entering={enteringAnimation}>
        <View>
          <Text
            key={`tip-title-${item}`}
            style={[
              fonts.textDark,
              fonts.alignCenter,
              fonts.bold,
              gutters.marginTop_10,
              {
                fontSize: moderateScale(37),
              },
            ]}>
            {i18next.language === Languages.AR
              ? TIPS_DATA[item].titleAR
              : TIPS_DATA[item].title}
          </Text>
        </View>
        <View>
          <BaseText
            key={`tip-text-${item}`}
            variant={TextVariant.M}
            weight={TextWeight.Regular}
            style={[
              fonts.gray500,
              fonts.alignCenter,
              gutters.marginTop_20,
              {
                fontSize: Dim.getDimension(16),
                lineHeight: 24,
              },
            ]}>
            {i18next.language === Languages.AR
              ? TIPS_DATA[item].descriptionAR
              : TIPS_DATA[item].description}
          </BaseText>
        </View>
      </Animated.View>
    );
  };

  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View key={`onboarding-pagination-event-${item}`} style={[layout.flex_1]}>
        {TIPS_DATA && TIPS_DATA[item] && (
          <View>
            <ImageVariant
              source={TIPS_DATA[item].imagePath}
              style={[
                styles.image,
                { marginTop: TIPS_DATA[item].id === 2 ? moderateScale(-4) : 0 },
              ]}
              resizeMode={'stretch'}
            />
            <Animated.View
              key={`onboarding-img-${progressIndex}`}
              style={[
                {
                  top: 13,
                  opacity: TIPS_DATA[item].id - 1 === progressIndex ? 1 : 0,
                },
                layout.absolute,
              ]}>
              <ImageVariant
                source={TIPS_DATA[item].imageContentPath}
                style={[styles.imageContent]}
                resizeMode={'contain'}
              />
            </Animated.View>
          </View>
        )}
      </View>
    );
  };

  useEffect(() => {
    LottieSplashScreen.hide();
  }, []);

  return (
    <SafeAreaView style={[layout.flex_1]}>
      <View style={[backgrounds.light]}>
        <BaseHeader
          showSkipIntro
          showLogo
          showLanguageButton
          showBackButton={false}
        />
      </View>
      <View style={[layout.center, layout.flex_1, backgrounds.light]}>
        <View style={[layout.flex_1, layout.col]}>
          <Carousel
            ref={carouselRef}
            loop={false}
            width={SCREEN_WIDTH}
            height={Dim.getDimension(414)}
            defaultIndex={0}
            autoPlay={false}
            data={arrayOfNumbers(TIPS_DATA?.length ?? 0)}
            scrollAnimationDuration={300}
            renderItem={renderItem}
            snapEnabled
            style={{
              flexDirection: isRTL ? 'row-reverse' : 'row',
              transform: isRTL ? [{ scaleX: -1 }] : [{ scaleX: 1 }],
            }}
            mode={'parallax'}
            modeConfig={{
              parallaxScrollingScale: 1,
              parallaxScrollingOffset: 1,
            }}
            onProgressChange={(_, absoluteProgress) => {
              progressValue.value = withTiming(absoluteProgress, {
                duration: 200,
              });
              const currentIndex = carouselRef.current?.getCurrentIndex();
              if (currentIndex !== undefined) {
                if (currentIndex > previousIndex.current) {
                  setEnteringAnimation(() =>
                    isRTL ? SlideInLeft : SlideInRight,
                  );
                } else if (currentIndex < previousIndex.current) {
                  setEnteringAnimation(() =>
                    isRTL ? SlideInRight : SlideInLeft,
                  );
                }

                previousIndex.current = currentIndex;
                setProgressIndex(currentIndex);
              }
              textCarouselRef?.current?.scrollTo({ index: currentIndex });
            }}
          />
          <Pagination
            progressIndex={progressIndex}
            paginationArray={
              isRTL
                ? arrayOfNumbers(TIPS_DATA.length).reverse()
                : arrayOfNumbers(TIPS_DATA.length)
            }
          />
          <RenderText item={progressIndex} />
        </View>

        <View
          style={[
            layout.justifyEnd,
            layout.row,
            layout.itemsEnd,
            gutters.paddingHorizontal_16,
            { gap: moderateScale(12) },
            isRTL && layout.rowReverse,
          ]}>
          {progressIndex !== 0 && (
            <BaseButton
              label={t('Back')}
              onPress={handleButtonBackPress}
              style={[gutters.marginVertical_20, { flex: 1 }]}
              height={moderateScale(48)}
              type={'primaryLight'}
              leftIcon={
                !isRTL && (
                  <BackArrowIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                    scaleX={isRTL ? -1 : 1}
                    color={colors.primary}
                  />
                )
              }
              rightIcon={
                isRTL && (
                  <BackArrowIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                    scaleX={isRTL ? -1 : 1}
                    color={colors.primary}
                  />
                )
              }
            />
          )}
          <BaseButton
            label={t('Next')}
            onPress={handleButtonPress}
            style={[gutters.marginVertical_20, { flex: 2 }]}
            height={moderateScale(48)}
            type={'darkPrimary'}
            labelStyle={[{ color: colors.primaryLight }]}
            withShadow
            rightIcon={
              !isRTL && (
                <NextArrowIcon
                  width={moderateScale(16)}
                  height={moderateScale(16)}
                  color={colors.primaryLight}
                />
              )
            }
            leftIcon={
              isRTL && (
                <BackArrowIcon
                  width={moderateScale(20)}
                  height={moderateScale(20)}
                  color={'#C3D72D'}
                />
              )
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: Dim.getHorizontalDimension(374),
    height: Dim.getFullHeight() * 0.46,
  },
  imageContent: {
    width: Dim.getHorizontalDimension(374),
    height: Dim.getFullHeight() * 0.46,
  },
});
export default TipsScreen;
