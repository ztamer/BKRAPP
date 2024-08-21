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
import { Dim } from '@/helpers/dim';
import FilterModal from '../../../screens/Modals/FilterModal';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';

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
  const { layout, gutters, backgrounds } = useTheme();
  const navigation = useNavigation();

  const filterModalRef = useRef<BottomSheetModal>(null);

  return (
    <SafeAreaView style={[layout.flex_1, backgrounds.base, style]}>
      {title && (
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_20,
          ]}>
          {displayBackIcon && (
            <TouchableWithoutFeedback
              style={[gutters.marginTop_5, gutters.marginLeft_20]}
              onPress={() => navigation.goBack()}>
              <BackIcon />
            </TouchableWithoutFeedback>
          )}
          <View style={{}}>
            <BaseText
              variant={TextVariant.L}
              weight={TextWeight.Bold}
              style={{
                maxWidth: Dim.getFullWidth() * 0.75,
              }}
              textAlign={'center'}
              ellipsizeMode={'tail'}
              numberOfLines={1}>
              {title}
            </BaseText>
          </View>
          {displayFilterIcon ? (
            <FilterIcon
              style={[gutters.marginRight_15]}
              onPress={() => filterModalRef?.current?.present()}
            />
          ) : (
            <View style={{ marginRight: 44 }} />
          )}
        </View>
      )}
      <View style={[layout.flex_1, centerChildren && layout.center]}>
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
