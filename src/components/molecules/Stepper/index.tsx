import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { TickIcon } from '@/components/atoms/Icons';

interface Step {
  label: string;
  status: 'done' | 'current' | 'future';
}

export type StepsProp = Step[];

interface StepperProps {
  steps: StepsProp;
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  const { gutters, layout } = useTheme();

  return (
    <View style={[layout.row, layout.rowHCenter, gutters.columnGap_40]}>
      {steps.map((step, index) => (
        <View
          key={index}
          style={[
            layout.row,
            gutters.columnGap_5,
            gutters.paddingHorizontal_10,
            { width: moderateScale(85) },
          ]}>
          {step.status === 'done' ? (
            <View
              style={[
                gutters.marginVertical_5,
                styles.stepIndicator,
                styles[step.status],
              ]}>
              <TickIcon
                style={[gutters.margin_5, gutters.marginBottom_10]}
                stroke={'white'}
              />
            </View>
          ) : (
            <View
              style={[
                gutters.marginVertical_5,
                styles.stepIndicator,
                styles[step.status],
              ]}
            />
          )}
          <BaseText
            color={step.status === 'future' ? 'gray200' : 'primary'}
            variant={TextVariant.M}
            weight={TextWeight.SemiBold}>
            {step.label}
          </BaseText>
        </View>
      ))}
    </View>
  );
};
const styles = StyleSheet.create({
  stepIndicator: {
    width: moderateScale(18),
    height: moderateScale(18),
    borderRadius: moderateScale(10),
  },
  done: {
    backgroundColor: '#2D3648',
  },
  current: {
    backgroundColor: '#2D3648',
    borderWidth: 0,
  },
  future: {
    backgroundColor: 'transparent',
    borderWidth: moderateScale(3),
    borderColor: '#A1A1A1',
  },
});
export default Stepper;
