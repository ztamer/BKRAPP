import { useTheme } from '@/theme';
import React from 'react';
import { arrayOfNumbers } from '@/helpers/utils';
import { View } from 'react-native';
import { ImageVariant } from '@/components/atoms';

interface PaginationProps {
  progressIndex: number;
}

const Pagination: React.FC<PaginationProps> = ({ progressIndex }) => {
  const { layout, images } = useTheme();

  return (
    <>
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
          />
        </View>
      ))}
    </>
  );
};
export default Pagination;
