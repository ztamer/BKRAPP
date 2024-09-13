import { type FC, type PropsWithChildren } from 'react';
import { useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Loader } from '@/components/molecules';
import { View } from 'react-native';
import { useTheme } from '@/theme';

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

  if (getFormLoading || getTaskFormLoading || continueProcessLoading) {
    return fallback;
  }
  if (fallbackForStartProcess && startProcessLoading) {
    return fallback;
  }
  return children as JSX.Element;
};

export const TaskLoadingFallback: FC = () => {
  const { layout } = useTheme();

  return (
    <View
      style={[
        layout.fullHeight,
        layout.fullWidth,
        layout.justifyCenter,
        layout.itemsCenter,
      ]}>
      <Loader />
    </View>
  );
};

export default TaskLoading;
