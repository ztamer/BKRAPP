import { SafeAreaView, View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme';

import type { PropsWithChildren } from 'react';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import React, { useRef } from 'react';
import { BackIcon, FilterIcon } from '@/components/atoms/Icons';
import { useNavigation } from '@react-navigation/native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Modals } from '@/enums/Pages';
import { BottomSheetContainer } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import FilterModal from '../../../screens/Modals/FilterModal';

export type PropsType = {
  title?: string;
  centerChildren?: boolean;
  displayBackIcon?: boolean;
  displayFilterIcon?: boolean;
  style?: ViewStyle;
  isDisplayingBottomSheet?: boolean;
} & PropsWithChildren;
export const EmptyViewComponent = () => <View />;

function SafeScreen({
  title,
  centerChildren = false,
  displayBackIcon = false,
  displayFilterIcon = false,
  children,
  style,
  isDisplayingBottomSheet = true,
}: PropsType) {
  const { layout, common, gutters, backgrounds } = useTheme();
  const navigation = useNavigation();
  const filterModalRef = useRef<BottomSheetModal>(null);
  return (
    <SafeAreaView style={[layout.flex_1, backgrounds.base, style]}>
      {title && (
        <View
          style={[layout.row, layout.justifyAround, gutters.marginVertical_20]}>
          {displayBackIcon && (
            <BackIcon
              style={[
                gutters.marginTop_5,
                layout.absolute,
                { left: moderateScale(15) },
              ]}
              onPress={() => {
                navigation.goBack();
              }}
            />
          )}
          <View style={common.width90}>
            <BaseText
              variant={TextVariant.L}
              weight={TextWeight.Bold}
              textAlign={'center'}>
              {title}
            </BaseText>
          </View>
          {displayFilterIcon && (
            <FilterIcon
              style={[layout.absolute, { right: moderateScale(15) }]}
              onPress={() => filterModalRef?.current?.present()}
            />
          )}
        </View>
      )}
      <View
        style={[
          gutters.marginHorizontal_12,
          layout.flex_1,
          centerChildren && layout.center,
        ]}>
        {children}
      </View>

      {isDisplayingBottomSheet && (
        <BottomSheetContainer
          name={Modals.FILTER_MODAL}
          ref={filterModalRef}
          handleComponent={EmptyViewComponent}
          enableDismissOnClose
          onDismiss={() =>
            filterModalRef &&
            filterModalRef.current &&
            filterModalRef.current.close()
          }
          snapPoints={['90%', '95%']}>
          <FilterModal />
        </BottomSheetContainer>
      )}
    </SafeAreaView>
  );
}

export default SafeScreen;
