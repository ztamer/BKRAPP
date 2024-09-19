import { FC, useRef } from 'react';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import AlertCard, { AlertCardProps } from '@/components/molecules/AlertCard';
import { useLoanAlertProps } from '@/hooks/useLoanAlertProps';
import EnhanceLoanBottomSheet from '../BottomSheets/EnhanceLoanBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { getInactiveLoanForm } from '@/screens/MerchantDetails/MerchantDetails';
import { useDispatch } from 'react-redux';

interface LoanCardProps extends Pick<AlertCardProps, 'customStyle'> {
  loan: Loan;
}

const LoanCard: FC<LoanCardProps> = ({ loan, ...props }) => {
  const dispatch = useDispatch();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const presentEnhanceToast = () => {
    enhanceBottomSheetRef.current?.present();
  };
  const closeEnhanceToast = () => {
    enhanceBottomSheetRef.current?.close();
  };
  const alertProps = useLoanAlertProps(loan, presentEnhanceToast);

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
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN);
          closeEnhanceToast();
        }}
      />
    </>
  );
};

export default LoanCard;
