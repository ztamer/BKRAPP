import { moderateScale } from '@/helpers/dim';
import { isIOS } from '@/helpers/utils';
import { useTimeout } from '@/hooks/useTimeoutOtp';
import { useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

export interface IOTPInputProps {
  otpCodeChanged: (otpCode: string) => void;
  length?: number;
}

const NUMBER_OF_INPUTS = 6;

export function OTPInput(props: IOTPInputProps) {
  const { otpCodeChanged, length } = props;
  const styles = useStyles();
  const [values, setValues] = useState<string[]>(['', '', '', '', '', '']);
  const itemsRef = useRef<Array<TextInput | null>>([]);

  const applyOTPCodeToInputs = (code: string) => {
    // split up code and apply it to all inputs
    const codeArray = code.split('');
    codeArray.forEach((char, index) => {
      const input = itemsRef.current[index];
      if (input) {
        input.setNativeProps({
          text: char,
        });
      }
    });
    // focus on last input as a cherry on top
    const lastInput = itemsRef.current[itemsRef.current.length - 1];
    if (lastInput) {
      lastInput.focus();
      otpCodeChanged(code);
    }
  };

  useTimeout(() => {
    // focus on the first input
    const firstInput = itemsRef.current[0];
    if (firstInput) {
      firstInput.focus();
    }
  }, 1000);

  return (
    // <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-around' }}>
    <View style={styles.otpContainer}>
      {Array.from({ length: length ?? NUMBER_OF_INPUTS }, (digit, index) => (
        <TextInput
          style={[
            styles.otpInput,
            // eslint-disable-next-line react-native/no-inline-styles
            {
              backgroundColor: 'white',
              paddingLeft: isIOS ? 0 : undefined,
              paddingRight: isIOS ? 10 : undefined,
            },
          ]}
          ref={el => {
            itemsRef.current[index] = el;
          }}
          key={index}
          keyboardType={'numeric'}
          value={values[index][0]}
          defaultValue={''}
          // first input can have a length of 6 because they paste their code into it
          maxLength={index === 0 ? 6 : 1}
          onChange={event => {
            const { text } = event.nativeEvent;

            // only continue one if we see a text of length 1 or 6
            if (text.length === 0 || text.length === 1 || text.length === 6) {
              if (text.length === 6) {
                applyOTPCodeToInputs(text);
                return;
              }
              // going forward, only if text is not empty
              if (
                text.length === 1 &&
                index !== (length ?? NUMBER_OF_INPUTS) - 1
              ) {
                const nextInput = itemsRef.current[index + 1];
                if (nextInput) {
                  nextInput.focus();
                }
              }
            }
            // determine new value
            const newValues = [...values];
            newValues[index] = text;

            // update state
            setValues(newValues);
            // also call callback as a flat string
            otpCodeChanged(newValues.join(''));
          }}
          onKeyPress={event => {
            if (event.nativeEvent.key === 'Backspace') {
              // going backward:
              if (index !== 0) {
                const previousInput = itemsRef.current[index - 1];
                if (previousInput) {
                  previousInput.focus();
                }
              }
            }
          }}
          autoComplete={'sms-otp'}
          textContentType={'oneTimeCode'}
        />
      ))}
    </View>
  );
}

const useStyles = () => {
  return StyleSheet.create({
    otpContainer: {
      flexDirection: 'row',
      marginTop: moderateScale(20),
      marginBottom: moderateScale(50),
    },
    otpInput: {
      height: moderateScale(40),
      width: moderateScale(40),
      backgroundColor: 'white',
      opacity: 0.5,
      borderRadius: 5,
      borderColor: 'gray',
      textAlign: 'center',
      marginHorizontal: 5,
      color: '#11175E',
      fontSize: 18,
    },
    otpInputFilled: {
      backgroundColor: 'white',
    },
  });
};
