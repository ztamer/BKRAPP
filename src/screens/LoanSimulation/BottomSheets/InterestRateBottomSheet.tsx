import { BottomSheetContainer } from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { BottomSheetRefType } from '@/types/schemas/types';

const InterestRateBottomSheet = forwardRef<BottomSheetModalMethods, any>(
  (_, ref) => {
    return (
      <BottomSheetContainer
        name={Modals.TRIGGER_INTEREST_RATE}
        ref={ref}
        enableDismissOnClose
        onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
        snapPoints={['80%']}>
        <IntrestRateContent
          handleClose={() => (ref as BottomSheetRefType)?.current?.close()}
        />
      </BottomSheetContainer>
    );
  },
);
export default InterestRateBottomSheet;
