import React, { FunctionComponent, useEffect, useState } from 'react';

import {
  complete as completeForm,
  pause as pauseForm,
  reject as rejectionForm,
} from '@/__mocks__/businessProcess';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch, useSelector } from 'react-redux';
import { BaseText, FormIO } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { updateOnboardingProcessStepAction } from '@/store/localStore/valifyStore/action';
import { getCurrentStepSelector } from '@/store/localStore/valifyStore/selectors';

interface TaskProps {
  task: any;
  submit?: any;
  processName: string;
  referenceNumber?: string;
  change?: (event: any) => void;
  onCustomEvent?: any;
  ocrUser?: object;
  setWebViewHeight?: any;
}
export const Task: FunctionComponent<TaskProps> = ({
  task,
  submit,
  change,
  processName,
  ...props
}) => {
  const dispatch = useDispatch();
  const [taskForm, setTaskForm] = useState<any>(undefined);
  const [submission, setSubmission] = useState<any>(undefined);
  const [error, setError] = useState<any>(undefined);
  const { gutters } = useTheme();
  const currentStep: number = useSelector(getCurrentStepSelector);
  const waitingTask = (form: { [key: string]: string | undefined }) => {
    if (form?.formMetaData) {
      setTaskForm(JSON.parse(form?.formMetaData));
    }
    if (form?.formData) {
      setSubmission({ data: JSON.parse(form?.formData) });
    }
  };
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
      dispatch(updateOnboardingProcessStepAction(0));
    }
  };

  const rejectedTask = () => {
    if (rejectionForm) {
      setTaskForm(rejectionForm);
      setSubmission({ data: { content: task.error.message } });
    }
  };
  const defaultTask = (form: { [key: string]: string | undefined }) => {
    setTaskForm(JSON.parse(form?.formMetaData ?? ''));
    if (form && form?.formData && typeof form?.formData === 'string') {
      setSubmission({ data: JSON.parse(form?.formData) } || {});
    } else {
      setSubmission({ data: form?.formData } || {});
    }

    dispatch(updateOnboardingProcessStepAction(currentStep + 1));
    // check when process is finished or form is empty
    if (!form?.formMetaData) {
      dispatch(updateOnboardingProcessStepAction(0));
      dispatch(BusinessProcessModule.actions.clearStartProcess());
      dispatch(
        BusinessProcessModule.actions.getProcessListAction({
          processKey: processName,
        }),
      );
    }
  };
  const prepareTask = () => {
    const form = (task?.form as { [key: string]: string | undefined }) || null;
    const status = task?.state;
    setError(task?.error);
    switch (status) {
      case 'WAITING':
        form !== null && waitingTask(form);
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
        form !== null && defaultTask(form);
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
