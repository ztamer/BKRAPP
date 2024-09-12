import { BaseButton, BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BulletPoint } from '@/screens/LoanSimulation/FeedbackScreens/DocsNeededScreen';
import { useTheme } from '@/theme';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const EnhanceLoanBottomSheet = forwardRef<BottomSheetModal, never>(
  (props, ref) => {
    const { t } = useTranslation('common');
    const { gutters, layout, fonts, colors, common } = useTheme();

    const openEnhance = () => {};

    return (
      <BottomSheetContainer
        name={Modals.SUPPORTING_DOCUMENTS}
        ref={ref}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => ref?.current?.close()}
        snapPoints={['50%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              ref?.current?.close();
            }}
            actionText={t('enhance_bottom_sheet.title')}>
            <View
              style={[
                gutters.paddingHorizontal_10,
                layout.justifyBetween,
                gutters.rowGap_15,
                { height: '85%' },
              ]}>
              <View>
                <BaseText color={'gray500'} style={fonts.size_16}>
                  {t('enhance_bottom_sheet.body.section1')}
                </BaseText>
              </View>

              <View style={[gutters.rowGap_10]}>
                <BaseText weight={TextWeight.Bold} style={fonts.size_16}>
                  {t('enhance_bottom_sheet.body.section2')}
                </BaseText>
                <View style={[gutters.paddingHorizontal_10]}>
                  <View style={[layout.fullWidth, layout.row]}>
                    <BulletPoint />
                    <BaseText color={'gray500'} style={fonts.size_16}>
                      {t('enhance_bottom_sheet.body.section3')}
                    </BaseText>
                  </View>
                  <View style={[layout.fullWidth, layout.row]}>
                    <BulletPoint />
                    <BaseText color={'gray500'} style={fonts.size_16}>
                      {t('enhance_bottom_sheet.body.section4')}
                    </BaseText>
                  </View>
                  <View style={[layout.fullWidth, layout.row]}>
                    <BulletPoint />
                    <BaseText color={'gray500'} style={fonts.size_16}>
                      {t('enhance_bottom_sheet.body.section5')}
                    </BaseText>
                  </View>
                </View>
              </View>

              <View>
                <BaseButton
                  label={t('enhancement_needed_screen.modal.action1')}
                  withShadow
                  labelStyle={{ color: colors.primaryLight }}
                  width={'100%'}
                  type={'darkPrimary'}
                  onPress={openEnhance}
                />
              </View>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    );
  },
);

export default EnhanceLoanBottomSheet;
