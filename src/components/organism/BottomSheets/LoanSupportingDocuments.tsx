import { BaseText } from '@/components/atoms';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const LoanSupportingDocsBottomSheet = forwardRef<BottomSheetModal>((_, ref) => {
  const { t } = useTranslation('common');
  const { gutters, layout, fonts, common } = useTheme();

  return (
    <BottomSheetContainer
      name={Modals.SUPPORTING_DOCUMENTS}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      snapPoints={['30%']}>
      <BottomSheetView
        style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
        <CombinedHeaderLayout
          isLoading={false}
          handleClose={() => {
            (ref as BottomSheetRefType)?.current?.close();
          }}
          actionText={t('supporting_docs_bottom_sheet.title')}>
          <View
            style={[
              gutters.paddingHorizontal_10,
              layout.justifyBetween,
              gutters.rowGap_15,
              { height: '85%' },
            ]}>
            <View>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('supporting_docs_bottom_sheet.body.section1')}
              </BaseText>
            </View>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetView>
    </BottomSheetContainer>
  );
});

export default LoanSupportingDocsBottomSheet;
