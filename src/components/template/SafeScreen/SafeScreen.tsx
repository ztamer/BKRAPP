import { SafeAreaView, View } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import React from 'react';
import { BackIcon, FilterIcon } from '@/components/atoms/Icons';
import { useNavigation } from '@react-navigation/native';

export type PropsType = {
  title?: string;
  centerChildren?: boolean;
  displayBackIcon?: boolean;
  displayFilterIcon?: boolean;
} & PropsWithChildren;
function SafeScreen({
  title,
  centerChildren = false,
  displayBackIcon = false,
  displayFilterIcon = false,
  children,
}: PropsType) {
  const { layout, common, gutters } = useTheme();
  const navigation = useNavigation();
  return (
    <SafeAreaView style={[layout.flex_1, common.backgroundPrimary]}>
      {title && (
        <View
          style={[layout.row, layout.justifyAround, gutters.marginVertical_20]}>
          {displayBackIcon && (
            <BackIcon
              style={gutters.marginTop_5}
              onPress={() => {
                navigation.goBack();
              }}
            />
          )}
          <BaseText
            variant={TextVariant.L}
            weight={TextWeight.Bold}
            textAlign={'center'}>
            {title}
          </BaseText>
          {displayFilterIcon && <FilterIcon />}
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
