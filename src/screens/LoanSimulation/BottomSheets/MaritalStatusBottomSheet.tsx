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
import EditMartialStatus, {
  IEditMartialStatusProps,
} from '../BottomSheetsContent/EditMaritalStatus';
import { BottomSheetRefType } from '@/types/schemas/types';

type MaritalStatusBottomSheetProps = IEditMartialStatusProps;

const MaritalStatusBottomSheet = forwardRef<
  BottomSheetModalMethods,
  MaritalStatusBottomSheetProps
>((props, ref) => {
  const { t } = useTranslation(['common']);
  const { layout, common } = useTheme();

  return (
    <BottomSheetContainer
      name={Modals.EDIT_MARTIAL_STATUS}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      snapPoints={['50%', '50%']}>
      <BottomSheetView
        style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
        <CombinedHeaderLayout
          isLoading={false}
          handleClose={() => {
            (ref as BottomSheetRefType)?.current?.close();
          }}
          actionText={t('EDIT_MARITAL_STATUS')}>
          <EditMartialStatus {...props} />
        </CombinedHeaderLayout>
      </BottomSheetView>
    </BottomSheetContainer>
  );
});
export default MaritalStatusBottomSheet;
