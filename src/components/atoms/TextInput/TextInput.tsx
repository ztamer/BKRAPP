import React, { ReactNode, useState } from 'react';
import {
  NativeSyntheticEvent,
  TextInput as NativeTextInput,
  View as NativeView,
  StyleProp,
  Text,
  TextInputFocusEventData,
  TextInputProps,
  TextStyle,
  ViewStyle,
} from 'react-native';

import { TestIDs } from '@/enums/TestIDs';
import { Dim } from '@/helpers/dim';
import useTheme from '@/theme/hooks/useTheme';
import { BottomSheetTextInput, BottomSheetView } from '@gorhom/bottom-sheet';
import CurrencyInput from 'react-native-currency-input';
import { TextInput as GestureTextInput } from 'react-native-gesture-handler';
import { NUMBER_MASK } from '../../../helpers/constants';
import { BaseText } from '../BaseText';
import { TextVariant } from '../BaseText/BaseText';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTranslation } from 'react-i18next';
import { isIOS } from '@/helpers/utils';

export type AccessoryRenderFunction = (
  size: number,
  color?: string,
) => ReactNode;
export type TextInputAccessoryProps = {
  leftAccessory?: AccessoryRenderFunction;
  rightAccessory?: AccessoryRenderFunction;
};

export type TextProps = TextInputProps & {
  value?: string;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  autoFocus?: boolean;
  editable?: boolean;
  required?: boolean;
  withShadow?: boolean;
  date?: boolean;
  email?: boolean;
  customStyle?: {
    container?: StyleProp<ViewStyle>;
    text?: StyleProp<TextStyle>;
    shadow?: StyleProp<ViewStyle>;
    textContainer?: ViewStyle;
  };
  onFocus?: () => void;
  errorMessage?: string;
  isError?: boolean;
  displayError?: boolean;
  errorTextStyle?: StyleProp<TextStyle>;
  labelStyle?: StyleProp<TextStyle>;
  isBottomSheet?: boolean;
  onHandleKeyboardEvents?: (val: boolean) => void;
  label?: string;
  height?: number;
  currency?: boolean;
} & TextInputAccessoryProps;

const TEXT_MULTILINE_HEIGHT = Dim.getDimension(110);
const TextInput = React.forwardRef<GestureTextInput, TextProps>(
  (props: TextProps, ref) => {
    const { fonts, common, layout, gutters, colors, backgrounds } = useTheme();
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const { isRTL } = useLanguageOrientation();
    const { t } = useTranslation('loan');

    const handleFocus = () => {
      if (props.isBottomSheet) {
        props.onHandleKeyboardEvents && props.onHandleKeyboardEvents(true);
      }
      props.onFocus && props?.onFocus();
      setIsFocused(true);
    };
    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      props.onBlur && props.onBlur(e);
      if (props.isBottomSheet) {
        props.onHandleKeyboardEvents && props.onHandleKeyboardEvents(false);
      }
      setIsFocused(false);
    };
    const CustomTextInput = props.isBottomSheet
      ? BottomSheetTextInput
      : NativeTextInput;
    const View = props.isBottomSheet ? BottomSheetView : NativeView;
    const handleTextChange = (val: string) => {
      props.onChangeText && props.onChangeText(val);
    };

    const sharedProps: Partial<TextProps> = {
      placeholder: props.placeholder ?? props.label ?? '',
      autoFocus: props.autoFocus ?? false,
      editable: props.editable,
      returnKeyType: props.returnKeyType ?? 'done',
      textAlign: isRTL ? 'right' : 'left',

      style: [
        !isRTL && props?.customStyle?.text,
        props.isError && fonts.textError,
        fonts.size_16,
        layout.flex_1,
        fonts.bold,
        fonts.dark,
        props?.value ? fonts.semiBold : fonts.regular,

        {
          fontWeight: isIOS ? '700' : '400',
          color: colors.dark,
        },
        props.multiline && [
          gutters.marginVertical_10,
          { height: TEXT_MULTILINE_HEIGHT },
          !!props.height && { height: props.height },
        ],
        !props.multiline &&
          !!props.height && [
            { height: props.height },
            gutters.paddingVertical_10,
          ],
      ],
    };

    return (
      <View
        testID={TestIDs.TEXT_INPUT_CONTAINER}
        style={[
          layout.colHCenter,
          gutters.rowGap_10,
          layout.fullWidth,
          props?.customStyle?.container,
        ]}>
        {props.label && (
          <Text
            style={[
              fonts.gray500,
              !isRTL && fonts.textLeft,
              fonts.size_14,
              props.labelStyle,
            ]}>
            {!props.required ? props.label : `${props.label}*`}
          </Text>
        )}
        <View
          style={[
            common.textInputContainer,
            layout.rowHCenter,
            isRTL && layout.rowReverse,
            common.roundedInputContainer,
            gutters.paddingHorizontal_10,
            isFocused && common.borderSecondary,
            props.isError && common.borderError,
            props.editable === false && [backgrounds.light, common.borderNone],
            { backgroundColor: 'white' },
            props.withShadow &&
              isFocused && {
                borderWidth: 2,
                borderColor: 'rgba(0, 106, 115, 1)',
                shadowColor: '#006A73',
                backgroundColor: '#fff',
                shadowOffset: { width: 1, height: 1 },
                shadowOpacity: 0.4,
                shadowRadius: 20,
                elevation: 5,
              },
            props?.customStyle?.textContainer,
          ]}>
          {props.leftAccessory && props.leftAccessory(20)}
          {!props.currency ? (
            <CustomTextInput
              {...props}
              {...sharedProps}
              testID={TestIDs.CUSTOM_TEXT_INPUT}
              ref={ref}
              value={props.value ?? props.defaultValue}
              onChangeText={handleTextChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              keyboardType={props.keyboardType}
              secureTextEntry={props.secureTextEntry}
              blurOnSubmit={props.blurOnSubmit}
              multiline={props.multiline}
              style={[
                fonts.semiBold,
                { color: '#2C2C2C' },
                props?.customStyle?.text,
              ]}
              textAlignVertical={props.multiline ? 'top' : 'center'}
              {...(props.multiline && { numberOfLines: 5 })}
            />
          ) : (
            <CurrencyInput
              {...sharedProps}
              defaultValue={props?.defaultValue}
              value={
                // eslint-disable-next-line no-nested-ternary
                props?.value
                  ? Number(props?.value)
                  : props?.defaultValue
                  ? Number(props?.defaultValue)
                  : null
              }
              onChangeValue={text =>
                handleTextChange(text ? text.toString() : '')
              }
              keyboardType={'numeric'}
              {...NUMBER_MASK}
            />
          )}
          {props?.currency ? (
            <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
              {t('EGP')}
            </BaseText>
          ) : null}
          {props.rightAccessory && props.rightAccessory(20)}
        </View>
        {props.errorMessage && (props.isError || props.displayError) && (
          <Text
            style={[
              fonts.size_10,
              fonts.textDark,
              fonts.textError,
              fonts.regular,
              fonts.size_14,

              props.errorTextStyle,
            ]}>
            {props.errorMessage}
          </Text>
        )}
      </View>
    );
  },
);
export default TextInput;
