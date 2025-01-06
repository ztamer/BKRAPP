import { BaseText, ImageVariant } from '@/components/atoms';
import {
  ArrowLineIcon,
  BackIcon,
  CloseIcon,
  FilterIcon,
} from '@/components/atoms/Icons';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { BottomSheetContainer } from '@/components/template';
import { Modals } from '@/enums/Pages';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import type { PropsWithChildren } from 'react';
import React, { useRef } from 'react';
import {
  SafeAreaView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import FilterModal from '../../../screens/Modals/FilterModal';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';

export type PropsType = {
  title?: string;
  loading?: boolean;
  centerChildren?: boolean;
  displayBackIcon?: boolean;
  displayCloseIcon?: boolean;
  displayFilterIcon?: boolean;
  filterIconPointerEvents?:
    | 'auto'
    | 'none'
    | 'box-none'
    | 'box-only'
    | undefined;
  style?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
  childrenStyle?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
  displayLogo?: boolean;
  onPressFilterIcon?: () => void;
  isDisplayingBottomSheet?: boolean;
  customBackAction?: () => void;
  customCloseAction?: () => void;
} & PropsWithChildren;

export const EmptyViewComponent = () => <View />;

function SafeScreen({
  title,
  loading = false,
  centerChildren = false,
  displayBackIcon = false,
  displayCloseIcon = false,
  displayFilterIcon = false,
  filterIconPointerEvents = 'auto',
  displayLogo = false,
  children,
  style,
  childrenStyle,
  isDisplayingBottomSheet = true,
  onPressFilterIcon,
  customBackAction,
  customCloseAction,
}: PropsType) {
  const { layout, gutters, backgrounds, images } = useTheme();
  const navigation = useNavigation();
  const { isRTL } = useLanguageOrientation();

  const filterModalRef = useRef<BottomSheetModal>(null);

  return (
    <SafeAreaView style={[layout.flex_1, backgrounds.base, style]}>
      {/* title section */}
      <View
        style={[
          layout.rowHCenter,
          displayLogo && gutters.marginHorizontal_20,
          isRTL && { flexDirection: 'row-reverse' },
        ]}>
        {displayLogo && (
          <View
            style={[
              { width: moderateScale(95), height: moderateScale(60) },
              layout.absolute,
            ]}>
            <ImageVariant
              style={[layout.fullWidth, layout.fullHeight, styles.topImage]}
              source={images.completeLogo}
              resizeMode={'contain'}
            />
          </View>
        )}
        {(title || loading) && (
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              layout.itemsCenter,
              layout.fullWidth,
              gutters.marginVertical_20,
              gutters.paddingHorizontal_10,
              isRTL && { flexDirection: 'row-reverse' },
            ]}>
            {/* Left section - Flex 1 */}
            <View style={{ flex: 1 }}>
              {displayBackIcon ? (
                <TouchableWithoutFeedback
                  style={[
                    gutters.marginTop_5,
                    gutters.marginLeft_10,
                    layout.justifyCenter,
                    layout.itemsCenter,
                    { height: moderateScale(30), width: moderateScale(30) },
                  ]}
                  onPress={() =>
                    customBackAction ? customBackAction() : navigation.goBack()
                  }>
                  {isRTL ? (
                    <ArrowLineIcon
                      height={moderateScale(30)}
                      width={moderateScale(30)}
                    />
                  ) : (
                    <BackIcon
                      height={moderateScale(20)}
                      width={moderateScale(20)}
                    />
                  )}
                </TouchableWithoutFeedback>
              ) : (
                <View style={{ width: '25%' }} />
              )}
            </View>

            {/* Center section (title) - Flex 2 */}
            <View style={{ flex: 4, alignItems: 'center' }}>
              {!loading ? (
                <BaseText
                  style={{
                    fontFamily: isRTL
                      ? FontFamilyTypeAR.primaryBold
                      : FontFamilyTypeEN.primaryBold,
                  }}
                  textAlign={'center'}
                  ellipsizeMode={'tail'}
                  numberOfLines={1}>
                  {title}
                </BaseText>
              ) : (
                <SkeletonCard
                  width={Dim.getFullWidth() * 0.2}
                  height={Dim.getFullHeight() * 0.05}
                  style={{ borderRadius: 10 }}
                />
              )}
            </View>

            {/* Right section - Flex 1 */}
            <View
              pointerEvents={filterIconPointerEvents}
              style={[
                layout.row,
                { flex: 1, justifyContent: isRTL ? 'flex-start' : 'flex-end' },
              ]}>
              {displayFilterIcon && (
                <FilterIcon
                  style={[gutters.marginRight_15]}
                  onPress={() =>
                    onPressFilterIcon
                      ? onPressFilterIcon?.()
                      : filterModalRef?.current?.present()
                  }
                />
              )}
              {displayCloseIcon && (
                <TouchableWithoutFeedback
                  style={[
                    gutters.marginTop_5,
                    layout.justifyCenter,
                    layout.itemsCenter,
                    gutters.marginRight_15,
                    { height: moderateScale(30), width: moderateScale(30) },
                  ]}
                  onPress={() =>
                    customCloseAction
                      ? customCloseAction()
                      : navigation.goBack()
                  }>
                  <CloseIcon
                    height={moderateScale(20)}
                    width={moderateScale(20)}
                  />
                </TouchableWithoutFeedback>
              )}
            </View>
          </View>
        )}
      </View>
      <View
        style={[layout.flex_1, centerChildren && layout.center, childrenStyle]}>
        {children}
      </View>

      {isDisplayingBottomSheet && (
        <BottomSheetContainer
          name={Modals.FILTER_MODAL}
          ref={filterModalRef}
          enableDismissOnClose
          onDismiss={() =>
            filterModalRef &&
            filterModalRef.current &&
            filterModalRef.current.close()
          }
          snapPoints={['100%', '95%']}>
          <FilterModal />
        </BottomSheetContainer>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topImage: {
    height: moderateScale(60),
    width: moderateScale(95),
    resizeMode: 'contain',
  },
});

export default SafeScreen;
