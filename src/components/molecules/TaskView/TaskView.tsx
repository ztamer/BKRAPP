import React, { FunctionComponent, useEffect, useState } from 'react';

import {
  complete as completeForm,
  pause as pauseForm,
  reject as rejectionForm,
} from '@/__mocks__/businessProcess';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch } from 'react-redux';
import { BaseText, FormIO } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { updateOnboardingProcessStepAction } from '@/store/localStore/valifyStore/action';

interface TaskProps {
  task: any;
  submit?: any;
  processName: string;
  referenceNumber?: string;
  change?: (event: any) => void;
  onProcessEnd?: () => void;
  onCustomEvent?: any;
  ocrUser?: object;
  setWebViewHeight?: any;
}
export const Task: FunctionComponent<TaskProps> = ({
  task,
  submit,
  change,
  onProcessEnd,
  processName,
  ...props
}) => {
  const dispatch = useDispatch();
  const [taskForm, setTaskForm] = useState<any>(undefined);
  const [submission, setSubmission] = useState<any>(undefined);
  const [error, setError] = useState<any>(undefined);
  const { gutters } = useTheme();
  const waitingTask = (form: any) => {
    if (form?.formMetaData) {
      setTaskForm(JSON.parse(form?.formMetaData as string));
    }
    if (form?.formData) {
      setSubmission({ data: JSON.parse(form?.formData as string) });
    }
  };
  useEffect(() => {
    console.log('task ----', taskForm);
  }, [taskForm]);
  const proessingTask = () => {
    if (pauseForm) {
      setTaskForm(pauseForm);
      setSubmission({ data: {} });
    }
  };
  const finishedTask = () => {
    if (completeForm) {
      setTaskForm(completeForm);
      setSubmission({ data: {} });
      if (onProcessEnd) {
        onProcessEnd();
      }
    }
  };

  const rejectedTask = () => {
    if (rejectionForm) {
      setTaskForm(rejectionForm);
      setSubmission({ data: { content: task.error.message } });
    }
  };
  const defaultProcessTask = (defaultTask: any) => {
    if (defaultTask && defaultTask.form) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setTaskForm(JSON.parse(defaultTask.form));
      if (defaultTask.data && typeof defaultTask.data === 'string') {
        const taskObject = JSON.parse(defaultTask.data as string);
        setSubmission({ data: taskObject } || {});
        if (taskObject.form_name) {
          dispatch(
            updateOnboardingProcessStepAction(taskObject.form_name as string),
          );
        }
      } else {
        setSubmission({ data: defaultTask.data } || {});
        if (defaultTask.data.form_name) {
          dispatch(
            updateOnboardingProcessStepAction(
              defaultTask.data.form_name as string,
            ),
          );
        }
      }
    }
    // check when process is finished or form is empty
    if (!defaultTask?.form) {
      dispatch(BusinessProcessModule.actions.clearStartProcess());
      dispatch(
        BusinessProcessModule.actions.getProcessListAction({
          processKey: processName,
        }),
      );
    }
  };
  const prepareTask = () => {
    const status = task?.status;
    setError(task?.error);
    switch (status) {
      case 'WAITING':
        task !== null && waitingTask(task);
        break;
      case 'PROCESSING':
        proessingTask();
        break;
      case 'FINISHED':
        finishedTask();
        break;
      case 'REJECTED':
        rejectedTask();
        break;
      default:
        task !== null && defaultProcessTask(task);
        break;
    }
  };

  useEffect(() => {
    if (task) {
      prepareTask();
      props.ocrUser && setSubmission({ data: props.ocrUser });
    }
  }, [task, props.ocrUser]);
  return taskForm?.components?.length > 0 ? (
    <>
      <BaseText
        style={gutters.margin_5}
        variant={TextVariant.M}
        color={'error'}>
        {error?.message}
      </BaseText>
      <FormIO
        taskForm={taskForm}
        onCustomEvent={props.onCustomEvent}
        submission={submission}
        onSubmit={(data: any) => {
          if (submit) {
            submit(data);
          }
        }}
        setWebViewHeight={props.setWebViewHeight}
      />
    </>
  ) : null;
};
