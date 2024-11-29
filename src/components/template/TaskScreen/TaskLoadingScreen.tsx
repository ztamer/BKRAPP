import { type PropsWithChildren } from 'react';
import { useSelector } from 'react-redux';
import {
  BusinessProcessModule,
  CommonModule,
} from '@retail/rise-frontend-state-management';

interface ITaskLoadingProps {
  fallback: JSX.Element;
  fallbackForStartProcess?: boolean;
}

const TaskLoading = ({
  children,
  fallback,
  fallbackForStartProcess = true,
}: PropsWithChildren<ITaskLoadingProps>): JSX.Element => {
  const getFormLoading: boolean = useSelector(
    BusinessProcessModule.selectors.getProcessFormLoadingSelector,
  );
  const getTaskFormLoading: boolean = useSelector(
    BusinessProcessModule.selectors.getProcessTaskLoadingSelector,
  );
  const continueProcessLoading: boolean = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );
  const startProcessLoading: boolean = useSelector(
    BusinessProcessModule.selectors.startProcessLoadingSelector,
  );
  const otpSelector = useSelector(CommonModule.selectors.getOtpSelector);

  if (
    getFormLoading ||
    getTaskFormLoading ||
    (continueProcessLoading && !otpSelector)
  ) {
    return fallback;
  }
  if (fallbackForStartProcess && startProcessLoading) {
    return fallback;
  }
  return children as JSX.Element;
};

export default TaskLoading;
