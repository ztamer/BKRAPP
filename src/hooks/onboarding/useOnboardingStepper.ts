import { StepsProp } from '@/components/molecules/Stepper';
import { defaultStepper, stepperMappings } from '@/enums/Workflows';
import { Dispatch, SetStateAction, useState } from 'react';

const useOnboardingStepper = () => {
  const [stepper, setStepper] = useState<StepsProp | null>(null);

  const setStepperObj = (
    taskName: string,
    stepperSetter: Dispatch<SetStateAction<StepsProp | null>>,
  ) => {
    const updateStepper = stepperMappings[taskName] || defaultStepper;
    updateStepper(stepperSetter);
  };

  const updateStepper = (formName: string) => {
    setStepperObj(formName, setStepper);
  };

  return { updateStepper, stepper };
};

export default useOnboardingStepper;
