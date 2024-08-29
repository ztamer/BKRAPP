import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import { Dim, moderateScale } from '@/helpers/dim';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types/navigation';
import { CommonActions, useNavigation } from '@react-navigation/native';
import useTheme from '@/theme/hooks/useTheme';
import { arrayOfNumbers } from '@/helpers/utils';
import { Pages } from '@/enums/Pages';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { ImageVariant } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next/index';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import { Languages } from '@/enums/Languages';
import { BaseHeader, Spacer } from '@/components/molecules';
import Pagination from '@/components/molecules/Pagination/pagination';
import { NextArrowIcon, BackArrowIcon } from '@/components/atoms/Icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';

export type TipsScreenNavigationProp = StackNavigationProp<
  OnboardingStackParamList,
  Pages.TIPS_SCREEN
>;

function TipsScreen() {
  const { layout, gutters, fonts, images, backgrounds } = useTheme();
  const navigation = useNavigation<TipsScreenNavigationProp>();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_onBoarding, setOnBoarding] = useMMKVBoolean(StorageKeys.ON_BOARDING);
  const { t } = useTranslation(['common']);
  const handleButtonPress = () => {
    if (progressIndex === 2) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0, // Set the index to  0 to start at the first screen in the BottomTabNavigator
          routes: [{ name: 'Home' }], // Specify the route name for the Home screen
        }),
      );
      setOnBoarding(true);
    } else {
      carouselRef.current?.scrollTo({ index: progressIndex + 1 });
    }
  };
  const handleButtonBackPress = () => {
    carouselRef.current?.scrollTo({ index: progressIndex - 1 });
  };
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const textCarouselRef = useRef<ICarouselInstance | null>(null);
  const progressValue = useSharedValue<number>(0);
  const [progressIndex, setProgressIndex] = useState(0);
  const TIPS_DATA = [
    {
      id: 1,
      imagePath: images.tips.tip_1,
      imageContentPath: images.tips.illustration_tip_1,
      titleAR: 'استكشاف بلا حدود',
      descriptionAR:
        'انغمس في مجموعتنا الواسعة من معاملات المنتجات مع الآخرين.',
      title: 'Live your life,\na slice at a time',
      description:
        "Invest in your children's future now with our convenient loan options.",
    },
    {
      id: 2,
      imagePath: images.tips.tip_2,
      imageContentPath: images.tips.illustration_tip_2,
      titleAR: 'خطط سداد مرنة',
      descriptionAR:
        'قم بتخصيص مدفوعاتك لتناسب ميزانيتك. سواء كان ذلك أسبوعيًا، أو نصف أسبوعي، أو شهريًا - فأنت المسيطر.',
      title: 'Flexible payment plans for you.',
      description:
        'Our flexible payment plans make education financing hassle-free.',
    },
    {
      id: 3,
      imagePath: images.tips.tip_3,
      imageContentPath: images.tips.illustration_tip_3,
      titleAR: 'التحقق السريع',
      descriptionAR:
        'احصل على التحقق بسرعة مع بنك أبوظبي الأول. ابدأ الدراسة عاجلاً، لا داعي للانتظار',
      title: 'Track installments with ease.',
      description:
        'Keep track of your loan information from any location, at any time.',
    },
  ];

  const renderText: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        style={[
          layout.fullWidth,
          layout.center,
          gutters.paddingHorizontal_20,
          layout.flex_1,
        ]}>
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
      </View>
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
        <View style={[layout.flex_1, gutters.paddingBottom_20]}>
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
              if (currentIndex === TIPS_DATA.length - 1) {
                setProgressIndex(2);
              } else {
                setProgressIndex(currentIndex === 0 ? 0 : 1);
              }
              textCarouselRef?.current?.scrollTo({ index: currentIndex });
            }}
          />
          <Spacer style={{ marginTop: Dim.getDimension(250) }} />
          {!!progressValue && <Pagination progressIndex={progressIndex} />}
          <Carousel
            ref={textCarouselRef}
            loop={false}
            width={SCREEN_WIDTH}
            height={Dim.getDimension(200)}
            defaultIndex={0}
            autoPlay={false}
            data={arrayOfNumbers(TIPS_DATA?.length ?? 0)}
            scrollAnimationDuration={300}
            renderItem={renderText}
            snapEnabled
            enabled={false}
            mode={'parallax'}
            modeConfig={{
              parallaxScrollingScale: 1,
              parallaxScrollingOffset: 1,
            }}
          />
        </View>

        <View
          style={[
            layout.justifyEnd,
            layout.row,
            layout.itemsEnd,
            gutters.paddingHorizontal_16,
            { gap: 20 },
          ]}>
          {progressIndex !== 0 && (
            <BaseButton
              label={t('Back')}
              onPress={handleButtonBackPress}
              style={[gutters.marginVertical_20, { flex: 1 }]}
              height={moderateScale(48)}
              type={'primaryLight'}
              leftIcon={
                <BackArrowIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                />
              }
            />
          )}
          <BaseButton
            label={t('Next')}
            onPress={handleButtonPress}
            style={[gutters.marginVertical_20, { flex: 2 }]}
            height={moderateScale(48)}
            type={'darkPrimary'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            rightIcon={
              <NextArrowIcon
                width={moderateScale(16)}
                height={moderateScale(16)}
              />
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
