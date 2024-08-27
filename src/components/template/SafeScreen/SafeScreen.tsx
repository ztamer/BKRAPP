import { useTheme } from '@/theme';
import { SafeAreaView, View, ViewStyle } from 'react-native';

import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BackIcon, FilterIcon } from '@/components/atoms/Icons';
import { BottomSheetContainer } from '@/components/template';
import { Modals } from '@/enums/Pages';
import { Dim } from '@/helpers/dim';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import type { PropsWithChildren } from 'react';
import React, { useRef } from 'react';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import FilterModal from '../../../screens/Modals/FilterModal';
import { SkeltonCard } from '@/components/atoms/Skeleton/SkeltonCard';

export type PropsType = {
  title?: string;
  loading?: boolean;
  centerChildren?: boolean;
  displayBackIcon?: boolean;
  displayFilterIcon?: boolean;
  style?: ViewStyle;
  isDisplayingBottomSheet?: boolean;
} & PropsWithChildren;

export const EmptyViewComponent = () => <View />;

function SafeScreen({
  title,
  loading = false,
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
      {(title || loading) && (
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            gutters.marginVertical_20,
          ]}>
          {displayBackIcon ? (
            <TouchableWithoutFeedback
              style={[gutters.marginTop_5, gutters.marginLeft_20]}
              onPress={() => navigation.goBack()}>
              <BackIcon />
            </TouchableWithoutFeedback>
          ) : (
            <View style={{ width: '10%' }} />
          )}
          <View style={[layout.center]}>
            {!loading ? (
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
            ) : (
              <SkeltonCard
                width={Dim.getFullWidth() * 0.2}
                height={Dim.getFullHeight() * 0.05}
                style={{
                  borderRadius: 10,
                }}
              />
            )}
          </View>
          {displayFilterIcon ? (
            <FilterIcon
              style={[gutters.marginRight_15]}
              onPress={() => filterModalRef?.current?.present()}
            />
          ) : (
            <View style={{ width: '10%' }} />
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
