import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import EditAddress, {
  EditAddressProps,
} from '../BottomSheetsContent/EditAddress';
import { BottomSheetRefType } from '@/types/schemas/types';
import { useTranslation } from 'react-i18next';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

type EditAddressBottomSheetProps = EditAddressProps;

const EditAddressBottomSheet = forwardRef<
  BottomSheetModalMethods,
  EditAddressBottomSheetProps
>((props, ref) => {
  const { t } = useTranslation(['loan']);

  return (
    <BottomSheetContainer
      name={Modals.EDIT_ADDRESS}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      snapPoints={['70%']}>
      <KeyboardAwareScrollView>
        <CombinedHeaderLayout
          isLoading={false}
          handleClose={() => (ref as BottomSheetRefType)?.current?.close()}
          actionText={t('edit_address')}>
          <EditAddress {...props} />
        </CombinedHeaderLayout>
      </KeyboardAwareScrollView>
    </BottomSheetContainer>
  );
});
export default EditAddressBottomSheet;
