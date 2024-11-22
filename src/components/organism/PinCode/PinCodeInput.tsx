import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { TextInput } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import { BaseText, TextInputField } from '@/components/atoms';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChallengesModule,
  CommonModule,
} from '@retail/rise-frontend-state-management';
import useTimeout from '@/hooks/useTimeout';

const CELL_COUNT = 6;

type PinCodeProps = {
  onFulfill: (code: string) => void;
  cellCount?: number;
  timeToReach?: number;
  isBottomSheet?: boolean;
  showTimer?: boolean;
  submitTimeout?: number;
  remainingAttempts?: number;
};

const PinCodeInput = ({
  onFulfill,
  cellCount = CELL_COUNT,
  timeToReach = 30,
  isBottomSheet,
  showTimer = true,
  submitTimeout = 0,
  remainingAttempts,
}: PinCodeProps) => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['login']);
  const { layout, common, borders, gutters, fonts } = useTheme();
  const setTimeout = useTimeout();

  const [code, setCode] = useState('');
  const [containerIsFocused, setContainerIsFocused] = useState(false);
  const [timer, setTimer] = useState(timeToReach);

  const otp: any = useSelector(CommonModule.selectors.getOtpSelector);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer(prevTimer => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const codeDigitsArray = new Array(cellCount).fill(0);
  const ref = useRef<TextInput>(null);

  useEffect(() => {
    setTimeout(() => {
      handleOnPress();
    }, 300);
  }, []);

  const toDigitInput = (_value: number, idx: number) => {
    const emptyInputChar = '';
    const digit = code?.[idx] || emptyInputChar;
    const isCurrentDigit = idx === code?.length;
    const isLastDigit = idx === cellCount - 1;
    const isCodeFull = code?.length === cellCount;

    const getStyle = (): ViewStyle => {
      return {
        width: CELL_COUNT > 4 ? moderateScale(50) : moderateScale(66),
        height: CELL_COUNT > 4 ? moderateScale(60) : moderateScale(70),
        backgroundColor: 'transparent',
        borderColor: timer > 0 || code || !showTimer ? '#B0D1D4' : 'red',
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderLeftWidth: 0,
        borderRadius: 0,
      };
    };

    const isFocused = isCurrentDigit || (isLastDigit && isCodeFull);

    return (
      <View
        key={idx}
        style={[
          gutters.margin_5,
          common.textInputContainer,
          layout.rowHCenter,
          common.roundedInputContainer,
          containerIsFocused && isFocused && common.borderSecondary,
          layout.z10,
          layout.center,
          borders.rounded_20,
          getStyle(),
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          style={{ fontSize: 36 }}
          color={'dark'}>
          {digit}
        </BaseText>
      </View>
    );
  };

  const handleResendOtp = (): void => {
    dispatch(
      ChallengesModule.actions.resendOtp({
        uuid: otp?.initialResponse?.uuid,
        key: otp?.initialResponse?.encryptionKey,
      }),
    );
  };

  const handleOnPress = () => {
    if (ref.current) {
      setContainerIsFocused(true);
      ref.current.blur();
      ref.current.focus();
    }
  };

  const handleOnBlur = () => {
    setContainerIsFocused(false);
  };

  const handleChange = (val: string) => {
    const cleanedValue = val.replace(/[^0-9]/g, '');
    setCode(cleanedValue);

    if (cleanedValue.length === cellCount) {
      setTimeout(() => {
        onFulfill(cleanedValue);
        setCode('');
      }, submitTimeout);
    }
  };

  return (
    <View
      style={[
        layout.flex_1,
        layout.itemsCenter,
        layout.fullWidth,
        { marginTop: Dim.getDimension(30) },
      ]}>
      <Pressable
        style={[layout.row, layout.justifyBetween]}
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
      {typeof remainingAttempts !== 'undefined' && (
        <BaseText
          variant={TextVariant.S}
          style={{ lineHeight: 24 }}
          textAlign={'center'}>
          {t('OTPScreen.remainingAttempts', { x: remainingAttempts + 1 })}
        </BaseText>
      )}
      {showTimer && (
        <>
          {timer ? (
            <>
              <Text style={[gutters.marginBottom_5, gutters.marginTop_24]}>
                {t('OTPScreen.ResendCode')}{' '}
              </Text>
              <Text
                style={[gutters.marginVertical_5, fonts.primary, fonts.bold]}>
                {timer !== 0 ? formatTime(timer) : '00'}
              </Text>
            </>
          ) : null}
          <View
            style={[
              layout.col,
              layout.itemsCenter,
              gutters.rowGap_5,
              gutters.marginVertical_10,
              { display: timer > 0 ? 'none' : 'flex' },
            ]}>
            <Text>{t('OTPScreen.DontHaveOTP')}</Text>
            <TouchableOpacity
              onPress={() => {
                setTimer(timeToReach ?? 30);
                handleResendOtp();
                setCode('');
              }}>
              <Text style={[fonts.bold, fonts.textUnderLine, fonts.primary]}>
                {t('OTPScreen.SendOTP')}
              </Text>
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
});
