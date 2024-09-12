import {
  InteractionManager,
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
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChallengesModule,
  CommonModule,
} from '@retail/rise-frontend-state-management';

const CELL_COUNT = 6;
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
  const dispatch = useDispatch();
  const { t } = useTranslation(['login']);
  const { layout, common, borders, gutters, fonts } = useTheme();

  const [code, setCode] = useState('');
  const [containerIsFocused, setContainerIsFocused] = useState(false);
  const [timer, setTimer] = useState(timeToReach);

  const otp: any = useSelector(CommonModule.selectors.getOtpSelector);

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
    const emptyInputChar = '__';
    const digit = code?.[idx] || emptyInputChar;

    const isCurrentDigit = idx === code?.length;
    const isLastDigit = idx === cellCount - 1;
    const isCodeFull = code?.length === cellCount;
    const getStyle = (): ViewStyle => {
      return {
        width: CELL_COUNT > 4 ? moderateScale(46) : moderateScale(66),
        height: CELL_COUNT > 4 ? moderateScale(50) : moderateScale(70),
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
        <BaseText variant={TextVariant.L} color={'gray200'}>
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
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.paddingHorizontal_10,
        ]}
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
          {timer ? (
            <>
              <Text style={[gutters.marginBottom_5, gutters.marginTop_24]}>
                Resend code in
              </Text>
              <Text
                style={[gutters.marginVertical_5, fonts.primary, fonts.bold]}>
                {timer !== 0 ? timer : '00'}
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
