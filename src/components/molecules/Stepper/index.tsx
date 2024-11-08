import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { Dim, moderateScale } from '@/helpers/dim';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTranslation } from 'react-i18next';

interface Step {
  label?: string;
  status: 'done' | 'current' | 'future';
}

export type StepsProp = Step[];

interface StepperProps {
  steps: StepsProp;
  width?: number;
  isLoanCard?: boolean;
}

const Stepper: React.FC<StepperProps> = ({ steps, width, isLoanCard }) => {
  const { gutters, layout, borders } = useTheme();
  const { isRTL } = useLanguageOrientation();
  const { t } = useTranslation('common');

  const initialWidth = (SCREEN_WIDTH / steps.length) * 0.8;
  const rtlSteps = isRTL ? [...steps].reverse() : steps;

  return (
    <View
      style={[
        layout.row,
        layout.rowHCenter,
        gutters.columnGap_14,
        { justifyContent: 'space-evenly' },
      ]}>
      {rtlSteps.map((step, index) => (
        <View key={index} style={[layout.col, layout.itemsCenter]}>
          <View style={borders.rounded_12}>
            {step.status === 'done' ? <View style={[styles.done]} /> : <View />}
            {index < steps.length && (
              <View
                style={[
                  styles.lineContainer,
                  isRTL &&
                    step.status === 'current' && {
                      flexDirection: 'row-reverse',
                    },
                ]}>
                <View
                  style={[
                    styles.line,
                    !isLoanCard && { width: Dim.getDimension(60) },
                    step.status === 'done' || step.status === 'current'
                      ? styles.activeLine
                      : styles.inactiveLine,
                    isLoanCard && {
                      width: width
                        ? moderateScale(width)
                        : moderateScale(initialWidth),
                    },
                  ]}
                />
                <View
                  style={[
                    styles.line,
                    !isLoanCard && { width: Dim.getDimension(60) },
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
              {/**@ts-ignore-next-line */}
              {t(`stepper.${step.label}`)}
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
    zIndex: 9,
    width: Dim.getDimension(60),
    marginRight: moderateScale(-2),
  },
  passedStep: {
    backgroundColor: '#C3D72D',
    borderRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(0),
    borderBottomLeftRadius: moderateScale(0),
    zIndex: 10,
    width: Dim.getDimension(65),
  },
  inactiveLine: {
    backgroundColor: '#DEEBED',
    borderTopRightRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
    zIndex: 0,
    marginLeft: moderateScale(-3),
  },
});

export default Stepper;
