import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import TermsAndConditions from '../BottomSheetsContent/TermsAndConditions';
import { useSelector } from 'react-redux';
import { UserIdentityModule } from '@/store/localStore';
import { BottomSheetRefType } from '@/types/schemas/types';

const TermsAndConditionsBottomSheet = forwardRef<BottomSheetModalMethods, any>(
  (_, ref) => {
    const { t } = useTranslation(['formio']);
    const { layout, common } = useTheme();
    const termsAndConditions = useSelector(
      UserIdentityModule.selectors.getTermsConditionByNameSelector,
    );
    return (
      <BottomSheetContainer
        name={Modals.TERMS_AND_CONDITIONS}
        ref={ref}
        enableDismissOnClose
        onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
        snapPoints={['100%', '100%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              (ref as BottomSheetRefType)?.current?.close();
            }}
            actionText={t('Terms & conditions')}>
            <TermsAndConditions termsAndConditions={termsAndConditions} />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    );
  },
);
export default TermsAndConditionsBottomSheet;
