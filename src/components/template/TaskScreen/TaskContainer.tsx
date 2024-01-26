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
  additionalData: any;
  ocrUser?: any;
  setWebViewHeight?: any;
}
const TaskContainer: FunctionComponent<DetailsProps> = ({
  task,
  name,
  onCustomEvent,
  complete,
  additionalData,
  ocrUser,
  setWebViewHeight,
}) => {
  const { layout } = useTheme();
  const dispatch = useDispatch();

  const [submitListner, setSubmitListner] = useState<any>(false);

  const details: BusinessProcessModule.types.Process = useSelector(
    BusinessProcessModule.selectors.getProcessDetailsSelector,
  );
  useEffect(() => {
    console.log('ocrUser -----', ocrUser);
  }, [ocrUser]);
  useEffect(() => {
    console.log('additionalData -----', additionalData);
  }, [additionalData]);
  const startProcess: any = useSelector(
    BusinessProcessModule.selectors.startProcessSelector,
  );
  const getProcessTaskSelector: any = useSelector(
    BusinessProcessModule.selectors.getProcessTaskSelector,
  );
  useEffect(() => {
    if (submitListner) {
      setSubmitListner(false);
      submit(submitListner);
    }
  }, [submitListner]);

  useEffect(() => {
    console.log('tasktask ---', task);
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
    console.log('TASK CONTAINER ==>', data, complete);
    // check if is process started or not and if we are coming form the init form
    if (complete) {
      if (additionalData) {
        console.log('BusinessProcessModule.actions.continueProcessAction -1--');
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: name,
            request: { additionalData: { ...data, ...additionalData } },
            id: task && task?.taskId,
          }),
        );
      } else {
        console.log('BusinessProcessModule.actions.continueProcessAction -2--');
        dispatch(
          BusinessProcessModule.actions.continueProcessAction({
            processKey: name,
            request: { additionalData: data },
            id: task && task?.taskId,
          }),
        );
      }
    } else if (!startProcess && !getProcessTaskSelector) {
      console.log('BusinessProcessModule.actions.startProcessAction ---');
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: name,
          request: {
            additionalData:
              name === 'process'
                ? { ...data, ...additionalData, initiator: data.nid }
                : { ...data, ...additionalData },
          },
          // id: task.processInstanceId,
        }),
      );

      console.log('BusinessProcessModule.actions.clearGetProcessTask ---');
      dispatch(BusinessProcessModule.actions.clearGetProcessTask());
    } else if (task && task?.taskId === undefined) {
      console.log(
        'task && task?.taskId === undefined , ',
        task && task?.taskId === undefined,
      );
    }
    // check if we are coming from a continue process task or a already started process and is OPENED
    // if (continueProcessSelector || getProcessTaskSelector)
    else {
      console.log('BusinessProcessModule.actions.continueProcessAction ---');
      console.log('PAYLOAD __ continueProcessAction ---', {
        processKey: name,
        request: { additionalData: data, ...additionalData },
        id: task && task?.taskId,
      });
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: name,
          request: { additionalData: data, ...additionalData },
          id: task && task?.taskId,
        }),
      );
    }
  };
  return (
    <View style={[layout.fullWidth, layout.fullHeight]}>
      <TaskHeader data={details} />
      <TaskView
        setWebViewHeight={setWebViewHeight}
        ocrUser={ocrUser || null}
        processName={name}
        task={task}
        submit={setSubmitListner}
        onCustomEvent={onCustomEvent}
      />
    </View>
  );
};
export default TaskContainer;
