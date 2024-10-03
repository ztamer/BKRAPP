import { FC, useRef } from 'react';
import AlertCard, { AlertCardProps } from '@/components/molecules/AlertCard';
import { useLoanAlertProps } from '@/hooks/useLoanAlertProps';
import EnhanceLoanBottomSheet from '../BottomSheets/EnhanceLoanBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { getInactiveLoanForm } from '@/screens/MerchantDetails/MerchantDetails';
import { useDispatch } from 'react-redux';
import LoanSupportingDocsBottomSheet from '../BottomSheets/LoanSupportingDocuments';
import { LoanRequest } from '@/types/schemas/loan';

interface LoanCardProps extends Pick<AlertCardProps, 'customStyle'> {
  loan: LoanRequest;
}

const LoanCard: FC<LoanCardProps> = ({ loan, ...props }) => {
  const dispatch = useDispatch();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);
  const loanSupportingDocsBottomSheetRef = useRef<BottomSheetModal>(null);

  const presentEnhanceToast = () => {
    enhanceBottomSheetRef.current?.present();
  };
  const presentRequiredDocs = () => {
    loanSupportingDocsBottomSheetRef.current?.present();
  };
  const closeEnhanceToast = () => {
    enhanceBottomSheetRef.current?.close();
  };

  const alertProps = useLoanAlertProps(loan, {
    presentEnhanceToast,
    presentRequiredDocs,
  });

  if (!alertProps?.status) {
    return null;
  }

  return (
    <>
      <AlertCard {...alertProps} customStyle={props?.customStyle} />
      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        openEnhance={() => {
          getInactiveLoanForm(dispatch);
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
            isDoneEnhancingPoor: true,
          });
          closeEnhanceToast();
        }}
      />
      <LoanSupportingDocsBottomSheet ref={loanSupportingDocsBottomSheetRef} />
    </>
  );
};

export default LoanCard;
