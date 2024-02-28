import { SafeAreaView, ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import React from 'react';

export type PropsType = {
  title?: string;
} & PropsWithChildren;
function SafeScreen({ title, children }: PropsType) {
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

      <ScrollView
        style={[gutters.paddingHorizontal_24, gutters.marginBottom_40]}>
        <View style={layout.center}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default SafeScreen;
