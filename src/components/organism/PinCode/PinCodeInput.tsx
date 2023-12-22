import { moderateScale } from '../../../helpers/dim';
import { useTheme } from '../../../theme';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const PinCodeInput = () => {
  const { common, gutters, layout, fonts } = useTheme();

  const [code, setCode] = useState('');

  const [timer, setTimer] = useState(30);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer(prevTimer => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  const handleCodeChange = (value: string) => {
    if (value.length <= 4) {
      setCode(value);
    }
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
        {[1, 2, 3, 4].map(index => (
          <View
            key={index}
            style={[
              gutters.marginHorizontal_5,
              gutters.marginVertical_12,
              common.borderOne,
              common.backgroundWhite,
              common.borderSecondary,
              layout.z10,
              common.border20,
              layout.center,
              {
                width: moderateScale(42),
                height: moderateScale(42),
                backgroundColor: index <= code.length ? '#00317D' : '#ecf0f1',
                borderColor: timer > 0 || code ? '#00468C' : 'red',
              },
            ]}>
            <Text style={[fonts.light, fonts.size_18]}>{code[index - 1]}</Text>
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
          keyboardType="numeric"
          maxLength={4}
        />
      </View>
      <Text>00 : {timer !== 0 ? timer : '00'}</Text>
      <View style={[layout.row, gutters.colGap_10, gutters.marginVertical_16]}>
        <Text>Don't have OTP ?</Text>
        <TouchableOpacity onPress={() => setTimer(30)}>
          <Text style={fonts.bold}>Send OTP</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
export default PinCodeInput;
