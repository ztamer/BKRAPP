import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { View } from 'react-native';
import { BaseButton, BaseText } from '@/components/atoms';
import { BackArrowIcon, NextArrowIcon } from '@/components/atoms/Icons';
import { BottomSheetRefType } from '@/types/schemas/types';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { moderateScale } from '@/helpers/dim';

type GoBackBottomSheetProps = {
  onPress: () => void;
  screenName?: string;
};

const GoBackBottomSheet = forwardRef<
  BottomSheetModalMethods,
  GoBackBottomSheetProps
>(({ onPress, screenName }, ref) => {
  const { t } = useTranslation(['loan', 'common']);
  const { gutters, layout, backgrounds, fonts, colors } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <BottomSheetContainer
      name={Modals.GO_BACK}
      ref={ref}
      enableDismissOnClose
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      snapPoints={['35%']}>
      <CombinedHeaderLayout
        actionText={
          screenName
            ? t('SimulatorScreen.Go_back_with_screen', { screenName })
            : t('SimulatorScreen.Go_back')
        }
        isLoading={false}
        handleClose={() => {
          (ref as BottomSheetRefType)?.current?.close();
        }}>
        <View style={[gutters.paddingHorizontal_16]}>
          <BaseText textAlign={'left'} style={[fonts.size_16, fonts.gray500]}>
            {screenName
              ? t('go_back_description_with_screen', { screenName })
              : t('go_back_description')}
          </BaseText>
          <View>
            <BaseButton
              label={t('common:GO_BACK')}
              onPress={() => {
                onPress();
              }}
              style={[
                layout.fullWidth,
                backgrounds.red400,
                gutters.marginTop_20,
                { alignSelf: 'center' },
              ]}
              labelStyle={[fonts.size_18]}
              withShadow
              leftIcon={
                !isRTL && (
                  <BackArrowIcon
                    color={colors.primary}
                    height={moderateScale(20)}
                    width={moderateScale(20)}
                  />
                )
              }
              rightIcon={
                isRTL && (
                  <NextArrowIcon
                    color={colors.primary}
                    height={moderateScale(16)}
                    width={moderateScale(16)}
                  />
                )
              }
            />
          </View>
        </View>
      </CombinedHeaderLayout>
    </BottomSheetContainer>
  );
});

export default GoBackBottomSheet;
