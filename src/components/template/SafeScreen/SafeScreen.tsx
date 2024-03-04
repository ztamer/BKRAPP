import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import React from 'react';

export type PropsType = {
  title?: string;
  centerChildren?: boolean;
} & PropsWithChildren;
function SafeScreen({ title, centerChildren = false, children }: PropsType) {
  const { layout, common, gutters } = useTheme();

  return (
    <SafeAreaView style={[layout.flex_1, common.backgroundPrimary]}>
      {title && (
        <View style={gutters.marginVertical_20}>
          <BaseText
            variant={TextVariant.XL}
            weight={TextWeight.ExtraBold}
            textAlign={'center'}>
            {title}
          </BaseText>
        </View>
      )}
      <View
        style={[
          gutters.marginHorizontal_12,
          gutters.marginBottom_40,
          layout.flex_1,
          centerChildren && layout.center,
        ]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

export default SafeScreen;
