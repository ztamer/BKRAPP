import {
  InteractionManager,
  Pressable,
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { TextInput } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import { TextInputField } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';

const CELL_COUNT = 4;
type PinCodeProps = {
  onFulfill: (code: string) => void;
  cellCount?: number;
  timeToReach?: number;
  isBottomSheet?: boolean;
  showTimer?: boolean;
};
const PinCodeInput = ({
  onFulfill,
  cellCount = CELL_COUNT,
  timeToReach = 30,
  isBottomSheet,
  showTimer = true,
}: PinCodeProps) => {
  const [code, setCode] = useState('');
  const { layout, common, gutters, fonts } = useTheme();
  const [containerIsFocused, setContainerIsFocused] = useState(false);
  const [timer, setTimer] = useState(timeToReach);
  const { t } = useTranslation(['login']);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer(prevTimer => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  const codeDigitsArray = new Array(cellCount).fill(0);
  const ref = useRef<TextInput>(null);
  useEffect(() => {
    void InteractionManager.runAfterInteractions(() => {
      setContainerIsFocused(true);
      ref?.current?.focus();
    });
  }, []);
  const toDigitInput = (_value: number, idx: number) => {
    const emptyInputChar = ' ';
    const digit = code?.[idx] || emptyInputChar;

    const isCurrentDigit = idx === code?.length;
    const isLastDigit = idx === cellCount - 1;
    const isCodeFull = code?.length === cellCount;
    const getStyle = (): ViewStyle => {
      return {
        width: moderateScale(42),
        height: moderateScale(42),
        backgroundColor: digit !== ' ' ? '#00317D' : '#ecf0f1',
        borderColor: timer > 0 || code || !showTimer ? '#00468C' : 'red',
      };
    };
    const isFocused = isCurrentDigit || (isLastDigit && isCodeFull);
    return (
      <View
        key={idx}
        style={[
          gutters.margin_5,
          common.borderOne,
          common.backgroundWhite,
          containerIsFocused && isFocused && common.borderSecondary,
          layout.z10,
          common.border20,
          layout.center,
          getStyle(),
        ]}>
        <Text style={[fonts.light, fonts.size_18]}>{digit}</Text>
      </View>
    );
  };

  const handleOnPress = () => {
    setContainerIsFocused(true);
    ref?.current?.focus();
  };

  const handleOnBlur = () => {
    setContainerIsFocused(false);
  };
  const handleChange = (val: string) => {
    // Remove any non-digit characters from the input
    const cleanedValue = val.replace(/[^0-9]/g, '');

    setCode(cleanedValue);

    if (cleanedValue.length === cellCount) {
      onFulfill(cleanedValue);
    }
  };

  useEffect(() => {
    const interactionPromise = InteractionManager.runAfterInteractions(() => {
      setContainerIsFocused(true);
      ref?.current?.focus();
    });

    interactionPromise
      .then(() => {
        // Your code to execute after interactions
      })
      .catch(error => {
        console.error('InteractionManager.runAfterInteractions error:', error);
      });
  }, []);

  return (
    <View
      style={[
        layout.flex_1,
        layout.itemsCenter,
        layout.fullWidth,
        gutters.margin_5,
      ]}>
      <Pressable
        style={[layout.row, layout.justifyAround, gutters.columnGap_5]}
        onPress={handleOnPress}>
        {codeDigitsArray.map(toDigitInput)}
      </Pressable>
      <TextInputField
        ref={ref}
        value={code}
        autoFocus
        onChangeText={handleChange}
        onEndEditing={handleOnBlur}
        keyboardType={'number-pad'}
        returnKeyType={'done'}
        textContentType={'oneTimeCode'}
        maxLength={cellCount}
        customStyle={{ container: styles.hiddenCodeInput }}
        isBottomSheet={isBottomSheet}
      />

      {showTimer && (
        <>
          <Text style={gutters.marginVertical_5}>
            00 : {timer !== 0 ? timer : '00'}
          </Text>
          <View
            style={[
              layout.row,
              gutters.columnGap_10,
              gutters.marginVertical_16,
            ]}>
            <Text>{t('OTPScreen.DontHaveOTP')}</Text>
            <TouchableOpacity onPress={() => setTimer(timeToReach ?? 30)}>
              <Text style={fonts.bold}>{t('OTPScreen.SendOTP')}</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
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
  codeInputCellContainer: {
    height: 50,
    width: 50,
  },
});
