import React, { ReactNode, useCallback, useState } from 'react';
import {
  NativeSyntheticEvent,
  StyleProp,
  Text,
  TextInput as NativeTextInput,
  TextInputFocusEventData,
  TextInputProps,
  TextStyle,
  View as NativeView,
  ViewStyle,
} from 'react-native';

import { BottomSheetTextInput, BottomSheetView } from '@gorhom/bottom-sheet';
import { TextInput as GestureTextInput } from 'react-native-gesture-handler';
import { formatCurrency, isRTL } from '@/helpers/utils';
import { Dim } from '@/helpers/dim';
import useTheme from '@/theme/hooks/useTheme';
import { rgba } from 'polished';
import { TestIDs } from '@/enums/TestIDs';
import { CURRENCY } from '@/enums/Currencies';
import { BaseText } from '../BaseText';
import { TextVariant } from '../BaseText/BaseText';

export type AccessoryRenderFunction = (
  size: number,
  color?: string,
) => ReactNode;
export type TextInputAccessoryProps = {
  leftAccessory?: AccessoryRenderFunction;
  rightAccessory?: AccessoryRenderFunction;
};

type TextProps = TextInputProps & {
  value: string;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  autoFocus?: boolean;
  editable?: boolean;
  required?: boolean;
  date?: boolean;
  email?: boolean;
  customStyle?: {
    container?: StyleProp<ViewStyle>;
    text?: StyleProp<TextStyle>;
    shadow?: StyleProp<ViewStyle>;
    textContainer?: StyleProp<ViewStyle>;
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
    const { fonts, common, layout, gutters, backgrounds } = useTheme();
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const handleFocus = useCallback(() => {
      if (props.isBottomSheet) {
        props.onHandleKeyboardEvents && props.onHandleKeyboardEvents(true);
      }
      props.onFocus && props?.onFocus();
      setIsFocused(true);
    }, [props.onFocus, props.isBottomSheet]);
    const handleBlur = useCallback(
      (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
        props.onBlur && props.onBlur(e);
        if (props.isBottomSheet) {
          props.onHandleKeyboardEvents && props.onHandleKeyboardEvents(false);
        }
        setIsFocused(false);
      },
      [props.onBlur, props.isBottomSheet],
    );
    const CustomTextInput = props.isBottomSheet
      ? BottomSheetTextInput
      : NativeTextInput;
    const View = props.isBottomSheet ? BottomSheetView : NativeView;
    const handleTextChange = (val: string) => {
      props.onChangeText && props.onChangeText(val);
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
              fonts.gray300,
              fonts.textLeft,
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
            common.roundedInputContainer,
            gutters.paddingHorizontal_10,
            isFocused && common.borderSecondary,
            props.isError && common.borderError,
            props.editable === false && [backgrounds.light, common.borderNone],
            { backgroundColor: 'white' },
            props?.customStyle?.textContainer,
          ]}>
          {props.leftAccessory && props.leftAccessory(20)}
          <CustomTextInput
            {...props}
            testID={TestIDs.CUSTOM_TEXT_INPUT}
            ref={ref}
            style={[
              fonts.size_14,
              layout.flex_1,
              fonts.bold,
              props?.customStyle?.text,
              props.isError && fonts.textError,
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
              {
                fontWeight: '100',
              },
              fonts.dark,
              fonts.semiBold,
            ]}
            value={
              props?.currency
                ? formatCurrency(
                    parseFloat(props?.value) as unknown as number,
                    true,
                  )
                : props.value
            }
            placeholder={props.placeholder ?? ''}
            placeholderTextColor={rgba('#0D4261', 0.5)}
            onChangeText={handleTextChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            editable={props.editable}
            autoFocus={props.autoFocus ?? false}
            keyboardType={props.keyboardType}
            secureTextEntry={props.secureTextEntry}
            returnKeyType={props.returnKeyType}
            onSubmitEditing={props.onSubmitEditing}
            blurOnSubmit={props.blurOnSubmit}
            textAlign={isRTL ? 'right' : 'left'}
            multiline={props.multiline}
            textAlignVertical={props.multiline ? 'top' : 'center'}
            {...(props.multiline && { numberOfLines: 5 })}
          />
          {props?.currency ? (
            <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
              {CURRENCY.EGP}
            </BaseText>
          ) : null}
          {props.rightAccessory && props.rightAccessory(20)}
        </View>
        {(props.isError || props.displayError) && (
          <Text
            style={[
              fonts.size_10,
              fonts.textDark,
              fonts.textError,
              gutters.marginTop_10,
              gutters.marginLeft_20,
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
