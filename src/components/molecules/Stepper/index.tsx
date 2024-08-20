import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';

interface Step {
  label?: string;
  status: 'done' | 'current' | 'future';
}

export type StepsProp = Step[];

interface StepperProps {
  steps: StepsProp;
  width?: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, width }) => {
  const { gutters, layout, borders } = useTheme();

  return (
    <View
      style={[
        layout.row,
        layout.rowHCenter,
        gutters.columnGap_14,
        { justifyContent: 'space-evenly' },
      ]}>
      {steps.map((step, index) => (
        <View key={index} style={[layout.col, layout.itemsCenter]}>
          <View style={borders.rounded_12}>
            {step.status === 'done' ? <View style={[styles.done]} /> : <View />}
            {index < steps.length && (
              <View style={styles.lineContainer}>
                <View
                  style={[
                    styles.line,
                    step.status === 'done' || step.status === 'current'
                      ? styles.activeLine
                      : styles.inactiveLine,
                    {
                      width: width
                        ? moderateScale(width)
                        : moderateScale(SCREEN_WIDTH * (index / steps.length)),
                    },
                  ]}
                />
                <View
                  style={[
                    styles.line,
                    step.status === 'done'
                      ? styles.passedStep
                      : styles.inactiveLine,
                  ]}
                />
              </View>
            )}
          </View>
          {step.label && (
            <BaseText
              color={step.status === 'future' ? 'gray200' : 'primary'}
              variant={TextVariant.M}
              style={[gutters.marginTop_5]}
              textAlign={'center'}
              weight={
                step.status === 'future'
                  ? TextWeight.Regular
                  : TextWeight.SemiBold
              }>
              {step.label}
            </BaseText>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  done: {
    backgroundColor: '#2D3648',
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 0,
  },
  line: {
    height: 8,
    borderTopLeftRadius: moderateScale(10),
    borderBottomLeftRadius: moderateScale(10),
  },
  activeLine: {
    backgroundColor: '#C3D72D',
    borderRadius: moderateScale(10),
    marginRight: moderateScale(-2),
    zIndex: 9,
  },
  passedStep: {
    backgroundColor: '#C3D72D',
    borderRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(0),
    borderBottomLeftRadius: moderateScale(0),
    zIndex: 10,
  },
  inactiveLine: {
    backgroundColor: '#DEEBED',
    borderTopRightRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
    zIndex: 0,
    marginLeft: moderateScale(-4),
  },
});

export default Stepper;
