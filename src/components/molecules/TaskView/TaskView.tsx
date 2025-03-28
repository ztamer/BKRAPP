import React, { FunctionComponent, useEffect, useState } from 'react';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch } from 'react-redux';
import { FormIO } from '@/components/atoms';
import { updateOnboardingProcessStepAction } from '@/store/localStore/userIdentityStore/action';
import { OnboardingForms } from '@/enums/Workflows';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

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
  bgColor?: string;
  submissionData?: any;
  paddingTop?: string;
}
export const Task: FunctionComponent<TaskProps> = ({
  task,
  submit,
  onProcessEnd,
  processName,
  bgColor,
  paddingTop,
  submissionData = {},
  ...props
}) => {
  const dispatch = useDispatch();

  const { selectedLanguage } = useLanguageOrientation();

  const [taskForm, setTaskForm] = useState<any>(undefined);
  const [submission, setSubmission] = useState<any>(undefined);

  const defaultProcessTask = (defaultTask: any) => {
    if (defaultTask && defaultTask.form) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setTaskForm(JSON.parse(defaultTask.form));
      if (defaultTask.form && typeof defaultTask.form === 'string') {
        const taskObject = JSON.parse(defaultTask.form as string);
        setSubmission({ data: defaultTask?.data || {} });
        if (taskObject.name) {
          dispatch(
            updateOnboardingProcessStepAction(taskObject.name as string),
          );
        }
      } else {
        setSubmission({ data: defaultTask.form });
        if (defaultTask.form.name) {
          dispatch(
            updateOnboardingProcessStepAction(defaultTask.form.name as string),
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
    try {
      const form = task.form || null;

      if (!form?.formMetaData) {
        // show success modal and goback if no errors
        if (!task.businessCode && !task.message) {
          dispatch(updateOnboardingProcessStepAction(OnboardingForms.FINISH));
        }
      }

      task !== null && defaultProcessTask(task);
    } catch (error) {
      console.error('prepareTask error: ', error);
    }
  };

  useEffect(() => {
    if (task && task.form) {
      prepareTask();
    }
  }, [task]);

  useEffect(() => {
    setSubmission({ data: { ...submission?.data, ...submissionData } });
  }, [submissionData]);

  return taskForm?.components?.length > 0 ? (
    <FormIO
      taskForm={taskForm}
      onCustomEvent={props.onCustomEvent}
      submission={submission}
      bgColor={bgColor}
      onSubmit={(data: any) => {
        if (submit) {
          submit(data);
        }
      }}
      setWebViewHeight={props.setWebViewHeight}
      selectedLanguage={selectedLanguage}
    />
  ) : null;
};
