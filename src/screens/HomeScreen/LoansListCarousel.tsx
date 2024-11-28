import Pagination from '@/components/molecules/Pagination/pagination';
import { TestIDs } from '@/enums/TestIDs';
import { Dim, moderateScale } from '@/helpers/dim';
import layout from '@/theme/layout';
import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  LightSpeedInLeft,
  LightSpeedOutLeft,
  useSharedValue,
} from 'react-native-reanimated';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import { RenderLoanItem } from '../LoansList/LoanItem';
import { useTheme } from '@/theme';

const CARD_HEIGHT = moderateScale(180);

const LoansListCarousel = ({
  onPressViewDetails,
}: {
  onPressViewDetails: () => void;
}) => {
  const carouselRef = useRef<ICarouselInstance | null>(null);
  const { loansList } = useGetLoansMethods();
  const [progressIndex, setProgressIndex] = useState(0);
  const progressValue = useSharedValue<number>(0);
  const { gutters } = useTheme();
  return (
    <Animated.View entering={LightSpeedInLeft} exiting={LightSpeedOutLeft}>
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
          data={loansList ?? []}
          scrollAnimationDuration={50}
          renderItem={({ item }) => {
            return (
              <RenderLoanItem
                item={item}
                onPressViewDetails={onPressViewDetails}
                itemStyle={[gutters.marginHorizontal_20, layout.fullHeight]}
              />
            );
          }}
          mode={'parallax'}
          modeConfig={{
            parallaxScrollingScale: 1,
            parallaxScrollingOffset: 1,
          }}
          onScrollEnd={index => {
            if (!loansList) return;
            setProgressIndex(index);
          }}
          onProgressChange={(_, absoluteProgress) => {
            progressValue.value = absoluteProgress;
          }}
        />
      </View>

      {!!progressValue && loansList && loansList?.length > 1 && (
        <View style={[layout.row, layout.center, gutters.marginTop_12]}>
          <Pagination
            progressIndex={progressIndex}
            paginationLength={
              (loansList?.length === 1 ? 0 : loansList?.length) ?? 0
            }
          />
        </View>
      )}
    </Animated.View>
  );
};

export default LoansListCarousel;
