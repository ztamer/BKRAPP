/* eslint-disable no-param-reassign */
import React, { FunctionComponent, useEffect } from 'react';
import { View } from 'react-native';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { useDispatch, useSelector } from 'react-redux';
import { OnboardingForms } from '@/enums/Workflows';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';
import { setTaskDataToBeSubmittedAction } from '@/store/localStore/userIdentityStore/action';
import { TaskView } from '@/components/molecules';
import { mapMaritalStatus, MARITAL_STATUSES } from '@/enums/MaritalStatuses';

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
}) => {
  const dispatch = useDispatch();

  const startProcess: any = useSelector(
    BusinessProcessModule.selectors.startProcessSelector,
  );
  const getProcessTaskSelector: any = useSelector(
    BusinessProcessModule.selectors.getProcessTaskSelector,
  );

  const { handleChangeEmailOrPhone } = useOTPChallengeMethods();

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

  const submit = (data: Record<string, any>) => {
    //TODO: move elsewhere
    try {
      if (data.form_updated_marital_status === data.form_marital_status) {
        delete data['form_updated_marital_status'];
      }
      if (data.form_updated_street === data.form_street) {
        delete data['form_updated_street'];
      }
      if (data.form_updated_police_station === data.form_police_station) {
        delete data['form_updated_police_station'];
      }
      if (data.form_updated_governorate === data.form_governorate) {
        delete data['form_updated_governorate'];
      }
      if (
        data.form_marital_status &&
        !Object.values(MARITAL_STATUSES).includes(
          data.form_marital_status as MARITAL_STATUSES,
        )
      ) {
        data['form_marital_status'] = mapMaritalStatus(
          data.form_marital_status as string,
        );
      }
      if (data.skip_container?.skip) {
        delete data['skip_container'];
        data['skip'] = true;
      }
    } catch (error) {
      console.error('error in submit: task container: ', error);
    }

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

        if (
          parsedForm.name === OnboardingForms.REGISTRATION_FORM ||
          parsedForm.name === OnboardingForms.APPLICANT_DETAILS_V0 ||
          parsedForm.name === OnboardingForms.CUSTOMER_ADDITIONAL_DETAILS_FORM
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
      <TaskView
        setWebViewHeight={setWebViewHeight}
        ocrUser={ocrUser || null}
        processName={name}
        task={task}
        change={onChange}
        submit={submit}
        onCustomEvent={onCustomEvent}
        onProcessEnd={onProcessEnd}
        bgColor={bgColor}
        submissionData={submissionData}
      />
    </View>
  );
};
export default TaskContainer;
