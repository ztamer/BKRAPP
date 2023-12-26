import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ViewStyle,
  InteractionManager,
  Pressable,
  StyleSheet,
} from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

interface PinCodeInputProps {
  pinCodeLength: number;
  timeToReach?: number;
  onFulfill?: (code: string) => void;
}

const PinCodeInput: React.FC<PinCodeInputProps> = ({
  pinCodeLength,
  timeToReach,
  onFulfill,
}) => {
  const { common, gutters, layout, fonts } = useTheme();
  const ref = useRef<TextInput>(null);
  const [code, setCode] = useState('');
  const [containerIsFocused, setContainerIsFocused] = useState(false);
  const codeDigitsArray = new Array(pinCodeLength).fill(0);

  const [timer, setTimer] = useState(timeToReach ?? 30);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer(prevTimer => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  const handleCodeChange = (value: string) => {
    // Remove any non-digit characters from the input
    const cleanedValue = value.replace(/[^0-9]/g, '');

    setCode(cleanedValue);

    if (cleanedValue.length === pinCodeLength) {
      onFulfill && onFulfill(cleanedValue);
    }
  };
  const handleOnBlur = () => {
    setContainerIsFocused(false);
  };
  const handleOnPress = () => {
    setContainerIsFocused(true);
    ref?.current?.focus();
  };

  useEffect(() => {
    void InteractionManager.runAfterInteractions(() => {
      setContainerIsFocused(true);
      ref?.current?.focus();
    });
  }, []);
  const getStyle = (isFocused: boolean): ViewStyle => {
    return {
      width: moderateScale(42),
      height: moderateScale(42),
      backgroundColor: isFocused ? '#00317D' : '#ecf0f1',
      borderColor: timer > 0 || code ? '#00468C' : 'red',
    };
  };
  const toDigitInput = (_value: number, idx: number) => {
    const emptyInputChar = ' ';
    const digit = code?.[idx] || emptyInputChar;

    const isCurrentDigit = idx === code?.length;
    const isLastDigit = idx === pinCodeLength - 1;
    const isCodeFull = code?.length === pinCodeLength;

    const isFocused = isCurrentDigit || (isLastDigit && isCodeFull);

    return (
      <View
        key={idx}
        style={[
          common.borderOne,
          common.backgroundWhite,
          common.borderSecondary,
          layout.z10,
          common.border20,
          layout.center,
          getStyle(isFocused && containerIsFocused),
        ]}>
        <Text style={[fonts.light, fonts.size_18]}>{digit}</Text>
      </View>
    );
  };
  return (
    <>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          layout.center,
          gutters.marginVertical_20,
        ]}>
        <Pressable
          style={[layout.row, layout.justifyAround, gutters.columnGap_10]}
          onPress={handleOnPress}>
          {codeDigitsArray.map(toDigitInput)}
        </Pressable>
        <TextInput
          style={[styles.hiddenCodeInput]}
          ref={ref}
          value={code}
          autoFocus
          onChangeText={handleCodeChange}
          onEndEditing={handleOnBlur}
          keyboardType={'number-pad'}
          returnKeyType={'done'}
          textContentType={'oneTimeCode'}
          maxLength={pinCodeLength}
        />
      </View>
      <Text style={gutters.marginVertical_5}>
        00 : {timer !== 0 ? timer : '00'}
      </Text>
      <View
        style={[layout.row, gutters.columnGap_10, gutters.marginVertical_16]}>
        <Text>{`Don't have OTP ?`}</Text>
        <TouchableOpacity onPress={() => setTimer(timeToReach ?? 30)}>
          <Text style={fonts.bold}>Send OTP</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
export default PinCodeInput;

const styles = StyleSheet.create({
  hiddenCodeInput: {
    position: 'absolute',
    height: 0,
    width: 0,
    opacity: 0,
  },
});
