import { FC, useRef } from 'react';
import AlertCard, { AlertCardProps } from '@/components/molecules/AlertCard';
import { useLoanAlertProps } from '@/hooks/useLoanAlertProps';
import EnhanceLoanBottomSheet from '../BottomSheets/EnhanceLoanBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import { CustomBusinessProcessModule } from '@/screens/MerchantDetails/MerchantDetails';
import { useDispatch } from 'react-redux';
import LoanSupportingDocsBottomSheet from '../BottomSheets/LoanSupportingDocuments';
import { LoanRequest } from '@/types/schemas/loan';
import PoorSupportingDocsBottomSheet from '../BottomSheets/PoorSupportingDocuments';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { LoanStatusEnum } from '@/enums/LoanStatusEnum';
import { useTranslation } from 'react-i18next';
import { useCurrentUser } from '@/hooks/useCurrentUser';

interface LoanCardProps extends Pick<AlertCardProps, 'customStyle'> {
  loan: LoanRequest;
}

const LoanCard: FC<LoanCardProps> = ({ loan, ...props }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const { isUserAuthenticated } = useCurrentUser();

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);
  const loanSupportingDocsBottomSheetRef = useRef<BottomSheetModal>(null);
  const poorSupportingDocsBottomSheetRef = useRef<BottomSheetModal>(null);

  const presentEnhanceDocs = () => {
    enhanceBottomSheetRef.current?.present();
  };
  const presentRequiredDocs = () => {
    loanSupportingDocsBottomSheetRef.current?.present();
  };
  const presentPoorRequiredDocs = () => {
    poorSupportingDocsBottomSheetRef.current?.present();
  };

  const closeEnhanceToast = () => {
    enhanceBottomSheetRef.current?.close();
  };
  const closePoorRequiredDocs = () => {
    poorSupportingDocsBottomSheetRef.current?.close();
  };

  const alertProps = useLoanAlertProps(loan, {
    presentEnhanceDocs,
    presentRequiredDocs,
    presentPoorRequiredDocs,
  });

  if (!alertProps?.status) {
    return null;
  }

  return (
    <>
      <AlertCard {...alertProps} customStyle={props?.customStyle} />
      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        showMembership={false}
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        openEnhance={async () => {
          const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
          const task: Task =
            await CustomBusinessProcessModule.getActiveOnboarding(mode);
          dispatch(
            BusinessProcessModule.actions.startProcessSuccessAction(task),
          );
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
            isDoneEnhancingPoor: true,
          });
          closeEnhanceToast();
        }}
      />
      <LoanSupportingDocsBottomSheet ref={loanSupportingDocsBottomSheetRef} />
      <PoorSupportingDocsBottomSheet
        ref={poorSupportingDocsBottomSheetRef}
        title={
          loan.status === LoanStatusEnum.ENHANCE_RETURNED_TO_CUSTOMER
            ? t('enhance_bottom_sheet.title')
            : undefined
        }
        showMembership={
          loan.status === LoanStatusEnum.ENHANCE_RETURNED_TO_CUSTOMER
        }
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        onPress={async () => {
          const mode = isUserAuthenticated ? 'SECURE' : 'PUBLIC';
          const task: Task =
            await CustomBusinessProcessModule.getActiveOnboarding(mode);
          dispatch(
            BusinessProcessModule.actions.startProcessSuccessAction(task),
          );
          navigationRef?.current?.navigate(Pages.LOAN_SIMULATION_SCREEN, {
            isDoneEnhancingPoor: true,
          });
          closePoorRequiredDocs();
        }}
      />
    </>
  );
};

export default LoanCard;
