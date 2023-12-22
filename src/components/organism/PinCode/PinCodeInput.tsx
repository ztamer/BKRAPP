import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { arrayOfNumbers } from '@/helpers/utils';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

interface PinCodeInputProps {
  pinCodeLength: number;
  timeToReach?: number;
}

const PinCodeInput: React.FC<PinCodeInputProps> = ({
  pinCodeLength,
  timeToReach,
}) => {
  const { common, gutters, layout, fonts } = useTheme();

  const [code, setCode] = useState('');

  const [timer, setTimer] = useState(timeToReach ?? 30);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer(prevTimer => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  const handleCodeChange = (value: string) => {
    if (value.length <= pinCodeLength) {
      setCode(value);
    }
  };
  const getStyle = (index: number): ViewStyle => {
    return {
      width: moderateScale(42),
      height: moderateScale(42),
      backgroundColor: index <= code.length ? '#00317D' : '#ecf0f1',
      borderColor: timer > 0 || code ? '#00468C' : 'red',
    };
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
        {arrayOfNumbers(pinCodeLength).map(index => (
          <View
            key={index}
            style={[
              gutters.margin_5,
              common.borderOne,
              common.backgroundWhite,
              common.borderSecondary,
              layout.z10,
              common.border20,
              layout.center,
              getStyle(index),
            ]}>
            <Text style={[fonts.light, fonts.size_18]}>{code[index]}</Text>
          </View>
        ))}
        <TextInput
          style={[
            layout.fullWidth,
            layout.absolute,
            layout.z1,
            gutters.paddingHorizontal_5,
            fonts.light,
          ]}
          value={code}
          onChangeText={handleCodeChange}
          keyboardType={'numeric'}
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
