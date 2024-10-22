import { BaseText } from '@/components/atoms';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const SupportingDocsBottomSheet = forwardRef<BottomSheetModalMethods, any>(
  (_, ref) => {
    const { t } = useTranslation(['process']);
    const { layout, gutters, fonts } = useTheme();
    return (
      <BottomSheetContainer
        name={'LIME_BRANCH.LOAN_SUPPORTING_DOCS_MODAL.title'}
        ref={ref}
        enableDismissOnClose
        onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
        snapPoints={['25%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            headerTextStyle={{ fontSize: moderateScale(20) }}
            handleClose={() => {
              (ref as BottomSheetRefType)?.current?.close();
            }}
            actionText={t('LIME_BRANCH.LOAN_SUPPORTING_DOCS_MODAL.title')}>
            <View
              style={[
                layout.fullWidth,
                gutters.paddingHorizontal_20,
                gutters.rowGap_15,
              ]}>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('LIME_BRANCH.LOAN_SUPPORTING_DOCS_MODAL.description')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    );
  },
);
export default SupportingDocsBottomSheet;
