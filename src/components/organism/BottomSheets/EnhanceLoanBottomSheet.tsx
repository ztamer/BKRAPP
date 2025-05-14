import { BaseButton, BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { BulletPoint } from '@/screens/LoanSimulation/FeedbackScreens/DocsNeededScreen';
import { useTheme } from '@/theme';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

interface IEnhanceLoanBottomSheetProps {
  openEnhance: () => void;
  showMembership?: boolean;
  disabled?: boolean;
}

const EnhanceLoanBottomSheet = forwardRef<
  BottomSheetModal,
  IEnhanceLoanBottomSheetProps
>(({ openEnhance, disabled, showMembership = true }, ref) => {
  const { t } = useTranslation('common');
  const { gutters, layout, fonts, colors, common } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <BottomSheetContainer
      name={Modals.SUPPORTING_DOCUMENTS}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      snapPoints={['53%']}>
      <BottomSheetView
        style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
        <CombinedHeaderLayout
          isLoading={false}
          handleClose={() => {
            (ref as BottomSheetRefType)?.current?.close();
          }}
          actionText={t('enhance_bottom_sheet.title')}
          customModalHeaderStyle={[gutters.marginBottom_12]}>
          <View
            style={[
              gutters.paddingHorizontal_20,
              layout.fullWidth,
              layout.justifyBetween,
              gutters.rowGap_20,
            ]}>
            <View>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('enhance_bottom_sheet.body.section1')}
              </BaseText>
            </View>

            <View style={[{ rowGap: 8 }]}>
              <BaseText
                weight={TextWeight.Bold}
                style={[fonts.size_16, { lineHeight: 24 }]}>
                {t('enhance_bottom_sheet.body.section2')}
              </BaseText>
              <View
                style={[
                  gutters.paddingHorizontal_10,
                  gutters.rowGap_0,
                  isRTL && layout.itemsEnd,
                ]}>
                <View
                  style={[
                    layout.fullWidth,
                    layout.row,
                    isRTL && layout.rowReverse,
                  ]}>
                  <BulletPoint />
                  <BaseText color={'gray500'} style={fonts.size_16}>
                    {t('enhance_bottom_sheet.body.section3')}
                  </BaseText>
                </View>
                <View
                  style={[
                    layout.fullWidth,
                    layout.row,
                    isRTL && layout.rowReverse,
                  ]}>
                  <BulletPoint />
                  <BaseText color={'gray500'} style={fonts.size_16}>
                    {t('enhance_bottom_sheet.body.section4')}
                  </BaseText>
                </View>
                {showMembership && (
                  <View
                    style={[
                      layout.fullWidth,
                      layout.row,
                      isRTL && layout.rowReverse,
                    ]}>
                    <BulletPoint />
                    <BaseText color={'gray500'} style={fonts.size_16}>
                      {t('enhance_bottom_sheet.body.section5')}
                    </BaseText>
                  </View>
                )}
              </View>
            </View>

            <View>
              <BaseButton
                label={t('poor_enhancement_needed_screen.modal.action1')}
                withShadow
                labelStyle={{ color: colors.primaryLight }}
                width={'100%'}
                type={'darkPrimary'}
                onPress={openEnhance}
                disabled={disabled}
                isLoadingWithText={disabled}
              />
            </View>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetView>
    </BottomSheetContainer>
  );
});

export default EnhanceLoanBottomSheet;
