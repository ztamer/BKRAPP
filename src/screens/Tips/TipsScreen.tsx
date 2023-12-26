import React, { useRef } from 'react';
import { SafeScreen } from '@/components/template';
import { StyleSheet, Text, View } from 'react-native';
import Carousel, {
  ICarouselInstance,
  TCarouselProps,
} from 'react-native-reanimated-carousel';
import { Dim, moderateScale } from '@/helpers/dim';
import { useSharedValue } from 'react-native-reanimated';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { useNavigation } from '@react-navigation/native';
import useTheme from '@/theme/hooks/useTheme';
import AnimatedDot from '@/components/atoms/AnimatedDot';
import { arrayOfNumbers } from '@/helpers/utils';
import FastImage from 'react-native-fast-image';
import { Pages } from '@/enums/Pages';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { ImageVariant } from '@/components/atoms';

type TipsScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.TIPS_SCREEN
>;
const CARD_WIDTH = Dim.getHorizontalDimension(315);
const CARD_HEIGHT = Dim.getDimension(439);
const CARROUSEL_HEIGHT = Dim.getDimension(580);
function TipsScreen() {
  const { layout, gutters, common, fonts, images } = useTheme();
  const navigation = useNavigation<TipsScreenNavigationProp>();
  const handleButtonPress = () => {
    navigation.navigate(Pages.REGISTRATION_SCREEN);
  };
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const progressValue = useSharedValue<number>(0);
  const TIPS_DATA = [
    {
      id: 1,
      imagePath: images.tips.tip_1,
      title: 'Explore without limits',
      description:
        'Dive into our vast collection of products transactions with others.',
    },
    {
      id: 2,
      imagePath: images.tips.tip_2,
      title: 'Flexible payment plans',
      description:
        'Tailor your payments to fit your budget. \n' +
        "Whether it's weekly, bi-weekly, or monthly – you're in control.",
    },
    {
      id: 3,
      imagePath: images.tips.tip_1,
      title: 'Flexible payment plans',
      description:
        'Tailor your payments to fit your budget. \n' +
        "Whether it's weekly, bi-weekly, or monthly – you're in control.",
    },
  ];
  const renderItem: TCarouselProps<number>['renderItem'] = ({ item }) => {
    return (
      <View
        key={`onboarding-pagination-event-${item}`}
        style={[
          layout.itemsCenter,
          gutters.marginTop_80,
          { height: CARD_HEIGHT },
        ]}>
        {TIPS_DATA && TIPS_DATA[item] && (
          <>
            <ImageVariant
              source={TIPS_DATA[item].imagePath}
              style={[
                styles.image,
                common.roundBorder,
                gutters.marginTop_32,
                common.backgroundWhite,
              ]}
            />
            <Text
              key={`tip-title-${item}`}
              style={[
                fonts.bold,
                fonts.size_24,
                fonts.textDark,
                fonts.alignCenter,
              ]}>
              {TIPS_DATA[item].title}
            </Text>
            <Text
              key={`tip-text-${item}`}
              style={[
                fonts.gray200,
                fonts.alignCenter,
                gutters.marginVertical_12,
                { height: moderateScale(200) },
              ]}>
              {TIPS_DATA[item].description}
            </Text>
          </>
        )}
      </View>
    );
  };
  return (
    <SafeScreen>
      <>
        <Carousel
          ref={carouselRef}
          loop={false}
          width={CARD_WIDTH}
          height={CARROUSEL_HEIGHT}
          style={[layout.itemsCenter]}
          defaultIndex={0}
          autoPlay={false}
          data={arrayOfNumbers(TIPS_DATA?.length ?? 0)}
          scrollAnimationDuration={800}
          renderItem={renderItem}
          snapEnabled
          mode={'parallax'}
          modeConfig={{
            parallaxScrollingScale: 0.98,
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
              gutters.marginBottom_12,
              layout.itemsCenter,
            ]}>
            {arrayOfNumbers(TIPS_DATA?.length ?? 0).map(value => (
              <AnimatedDot
                key={`onboarding-pagination-dot-${value}`}
                index={value}
                style={{ ...common.dotStyle, ...common.backgroundWhite }}
                progress={progressValue}
                scaleDots
              />
            ))}
          </View>
        )}
      </>
      <BaseButton
        label={'Continue'}
        onPress={handleButtonPress}
        style={gutters.marginVertical_40}
        width={moderateScale(250)}
        height={moderateScale(48)}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: Dim.getDimension(338),
    height: Dim.getDimension(338),
  },
});
export default TipsScreen;
