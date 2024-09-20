import React, {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import { View } from 'react-native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch, useSelector } from 'react-redux';
import { TaskHeader, TaskView } from '@/components/molecules';
import { OnboardingForms } from '@/enums/Workflows';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';
import { setTaskDataToBeSubmittedAction } from '@/store/localStore/userIdentityStore/action';

interface DetailsProps {
  task: BusinessProcessModule.types.Task;
  name: string;
  complete?: boolean;
  onCustomEvent: any;
  onProcessEnd?: () => void;
  onChange?: (event: any) => void;
  ocrUser?: any;
  setWebViewHeight?: any;
  submissionData?: any;
  bgColor?: string;
  setFinalLoader?: Dispatch<SetStateAction<boolean>>;
}
const TaskContainer: FunctionComponent<DetailsProps> = ({
  task,
  name,
  onCustomEvent,
  onProcessEnd,
  onChange,
  complete,
  ocrUser,
  setWebViewHeight,
  bgColor,
  submissionData = {},
  setFinalLoader,
}) => {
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

  const { handleChangeEmailOrPhone } = useOTPChallengeMethods();

  //TODO: remove this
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
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: name,
          request: { additionalData: { ...data } },
          queryParams: { processKey: name, taskId: task && task?.taskId },
          id: task && task?.taskId,
        }),
      );
    }
    if (!startProcess && !getProcessTaskSelector) {
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: name,
          request: {
            additionalData:
              name === 'process'
                ? {
                    ...data,
                    initiator: data.nid,
                  }
                : {
                    ...data,
                  },
          },
          // id: task.processInstanceId,
        }),
      );
    } else if (task && task?.taskId === undefined) {
      dispatch(
        BusinessProcessModule.actions.startProcessAction({
          processKey: name,
          request: {
            additionalData: {
              ...data,
            },
          },
        }),
      );
    }
    // check if we are coming from a continue process task or an already started process and is OPENED
    // if (continueProcessSelector || getProcessTaskSelector)
    else {
      if (task && task.form) {
        const parsedForm = JSON.parse(task.form);
        if (parsedForm.name === OnboardingForms.APPLICANT_DETAILS_V0) {
          setFinalLoader?.(true);
        }
        if (
          parsedForm.name === OnboardingForms.REGISTRATION_FORM ||
          parsedForm.name === OnboardingForms.APPLICANT_DETAILS_V0
        ) {
          const field =
            parsedForm.name === OnboardingForms.REGISTRATION_FORM
              ? 'phone'
              : 'email';

          const value: string =
            // eslint-disable-next-line no-nested-ternary
            parsedForm.name === OnboardingForms.REGISTRATION_FORM
              ? data.form_mobile_number
              : data?.form_email
              ? data?.form_email
              : task?.data?.form_email;

          handleChangeEmailOrPhone(field, value);
          dispatch(setTaskDataToBeSubmittedAction(data));
        }
      }

      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: name,
          request: { additionalData: { ...data } },
          queryParams: { processKey: name, taskId: task && task?.taskId },
          id: task && task?.taskId,
        }),
      );
    }
  };

  return (
    <View>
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
