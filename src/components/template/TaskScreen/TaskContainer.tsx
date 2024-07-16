import React, { FunctionComponent, useEffect, useState } from 'react';
import { View } from 'react-native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch, useSelector } from 'react-redux';
import { TaskHeader, TaskView } from '@/components/molecules';
import { useTheme } from '@/theme';

interface DetailsProps {
  task: BusinessProcessModule.types.Task;
  name: string;
  complete?: boolean;
  onCustomEvent: any;
  onProcessEnd?: () => void;
  onChange?: (event: any) => void;
  additionalData: any;
  ocrUser?: any;
  setWebViewHeight?: any;
  submissionData?: any;
  bgColor?: string;
}
const TaskContainer: FunctionComponent<DetailsProps> = ({
  task,
  name,
  onCustomEvent,
  onProcessEnd,
  onChange,
  complete,
  additionalData,
  ocrUser,
  setWebViewHeight,
  bgColor,
  submissionData = {},
}) => {
  const { layout } = useTheme();
  const dispatch = useDispatch();

  const [submitListener, setSubmitListener] = useState<any>(false);

  const details: BusinessProcessModule.types.Process = useSelector(
    BusinessProcessModule.selectors.getProcessDetailsSelector,
  );
  const startProcess: any = useSelector(
    BusinessProcessModule.selectors.startProcessSelector,
  );
  const getProcessTaskSelector: any = useSelector(
    BusinessProcessModule.selectors.getProcessTaskSelector,
  );
  useEffect(() => {
    if (submitListener) {
      setSubmitListener(false);
      submit(submitListener);
    }
  }, [submitListener]);

  useEffect(() => {
    if (task?.processInstanceId) {
      dispatch(
        BusinessProcessModule.actions.getProcessDetailsAction({
          processKey: name,
          id: task?.processInstanceId,
        }),
      );
    }
  }, [task]);

  const submit = (data: any) => {
    if (complete) {
      if (additionalData) {
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: name,
            request: { additionalData: { ...data, ...additionalData } },
            queryParams: { processKey: name, taskId: task && task?.taskId },
            id: task && task?.taskId,
          }),
        );
      } else {
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: name,
            request: { additionalData: { ...data } },
            queryParams: { processKey: name, taskId: task && task?.taskId },
            id: task && task?.taskId,
          }),
        );
      }
    } else if (!startProcess && !getProcessTaskSelector) {
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: name,
          request: {
            additionalData:
              name === 'process'
                ? {
                    ...data,
                    ...additionalData,
                    initiator: data.nid,
                  }
                : {
                    ...data,
                    ...additionalData,
                  },
          },
          // id: task.processInstanceId,
        }),
      );
      dispatch(BusinessProcessModule.actions.clearGetProcessTask());
    } else if (task && task?.taskId === undefined) {
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: name,
          request: {
            additionalData: {
              ...data,
              ...additionalData,
            },
          },
        }),
      );
    }
    // check if we are coming from a continue process task or an already started process and is OPENED
    // if (continueProcessSelector || getProcessTaskSelector)
    else {
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: name,
          request: { additionalData: { ...data, ...additionalData } },
          queryParams: { processKey: name, taskId: task && task?.taskId },
          id: task && task?.taskId,
        }),
      );
    }
  };
  return (
    <View style={[layout.fullWidth, layout.fullHeight, layout.center]}>
      <TaskHeader data={details} />
      <TaskView
        setWebViewHeight={setWebViewHeight}
        ocrUser={ocrUser || null}
        processName={name}
        task={task}
        change={onChange}
        submit={setSubmitListener}
        onCustomEvent={onCustomEvent}
        onProcessEnd={onProcessEnd}
        bgColor={bgColor}
        submissionData={submissionData}
      />
    </View>
  );
};
export default TaskContainer;
