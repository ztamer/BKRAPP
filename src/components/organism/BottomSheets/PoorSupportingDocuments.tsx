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
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const PoorSupportingDocsBottomSheet = forwardRef<
  BottomSheetModal,
  { onPress: () => void; title?: string; showMembership?: boolean }
>(({ onPress, title, showMembership }, ref) => {
  const { t } = useTranslation('common');
  const { gutters, layout, fonts, colors } = useTheme();
  const { isRTL } = useLanguageOrientation();

  return (
    <BottomSheetContainer
      name={Modals.SUPPORTING_DOCUMENTS}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      snapPoints={['47%']}>
      <CombinedHeaderLayout
        isLoading={false}
        handleClose={() => {
          (ref as BottomSheetRefType)?.current?.close();
        }}
        actionText={title ?? t('poor_enhancement_needed_screen.modal.title')}>
        <View
          style={[
            layout.justifyBetween,
            gutters.rowGap_15,
            gutters.paddingHorizontal_10,
          ]}>
          <View>
            <BaseText
              color={'gray500'}
              style={[fonts.size_16, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t('poor_enhancement_needed_screen.modal.body.section1')}
            </BaseText>
          </View>

          <View style={[gutters.rowGap_10]}>
            <BaseText
              weight={TextWeight.Bold}
              style={[fonts.size_16, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t('poor_enhancement_needed_screen.modal.body.section2')}
            </BaseText>
            <View style={[gutters.paddingHorizontal_10]}>
              <View
                style={[
                  layout.fullWidth,
                  layout.row,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}>
                <BulletPoint />
                <BaseText
                  color={'gray500'}
                  style={[
                    fonts.size_16,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}>
                  {t('poor_enhancement_needed_screen.modal.body.section3')}
                </BaseText>
              </View>
              <View
                style={[
                  layout.fullWidth,
                  layout.row,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}>
                <BulletPoint />
                <BaseText
                  color={'gray500'}
                  style={[
                    fonts.size_16,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}>
                  {t('poor_enhancement_needed_screen.modal.body.section4')}
                </BaseText>
              </View>
              {showMembership && (
                <View
                  style={[
                    layout.fullWidth,
                    layout.row,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}>
                  <BulletPoint />
                  <BaseText
                    color={'gray500'}
                    style={[
                      fonts.size_16,
                      { textAlign: isRTL ? 'right' : 'left' },
                    ]}>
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
              onPress={onPress}
            />
          </View>
        </View>
      </CombinedHeaderLayout>
    </BottomSheetContainer>
  );
});

export default PoorSupportingDocsBottomSheet;
