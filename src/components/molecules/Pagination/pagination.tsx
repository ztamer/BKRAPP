import { useTheme } from '@/theme';
import React from 'react';
import { arrayOfNumbers } from '@/helpers/utils';
import { View } from 'react-native';
import { ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';

interface PaginationProps {
  progressIndex: number;
  paginationLength?: number;
  paginationArray?: number[];
}

const Pagination: React.FC<PaginationProps> = ({
  progressIndex,
  paginationLength = 3,
  paginationArray = arrayOfNumbers(paginationLength),
}) => {
  const { layout, images } = useTheme();

  return (
    <View style={[layout.row, layout.center, { gap: 10 }]}>
      {paginationArray.map(value => (
        <View
          style={[layout.relative, { width: moderateScale(32) }]}
          key={value}>
          <ImageVariant
            source={images.common.slider_dot_active}
            style={{
              width: moderateScale(32),
              height: moderateScale(18),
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
          />
        </View>
      ))}
    </View>
  );
};
export default Pagination;
