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
import { isRTL } from '@/helpers/utils';
import { Dim } from '@/helpers/dim';
import useTheme from '@/theme/hooks/useTheme';
import { rgba } from 'polished';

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
        container?: ViewStyle;
        text?: TextStyle;
        shadow?: ViewStyle;
        textContainer?: ViewStyle;
    };
    onFocus?: () => void;
    errorMessage?: string;
    isError?: Boolean;
    errorTextStyle?: StyleProp<TextStyle>;
    labelStyle?: StyleProp<TextStyle>;
    isBottomSheet?: boolean;
    onHandleKeyboardEvents?: (val: boolean) => void;
    label?: string;
    height?: number;
} & TextInputAccessoryProps;

const TEXT_MULTILINE_HEIGHT = Dim.getDimension(110);
const TextInputField = React.forwardRef<GestureTextInput, TextProps>(
    (props: TextProps, ref) => {
        const { fonts, colors, common, layout, gutters } = useTheme();
        const [isFocused, setIsFocused] = useState<Boolean>(false);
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
        const TextInput = props.isBottomSheet
            ? BottomSheetTextInput
            : NativeTextInput;
        const View = props.isBottomSheet ? BottomSheetView : NativeView;
        const handleTextChange = (val: string) => {
            props.onChangeText && props.onChangeText(val);
        };
        return (
            <View
                style={[
                    layout.colHCenter,
                    gutters.tinyRowGap,
                    props?.customStyle?.container,
                ]}>
                {props.label && (
                    <Text
                        style={[
                            fonts.textPrimary,
                            fonts.textLeft,
                            fonts.textRegular,
                            props.labelStyle,
                        ]}>
                        {!props.required ? props.label : props.label + '*'}
                    </Text>
                )}
                <View
                    style={[
                        common.textInputContainer,
                        layout.rowHCenter,
                        common.roundedInputContainer,
                        gutters.paddingHorizontal_12,
                        isFocused && common.borderSecondary,
                        props.isError && common.borderError,
                        props.editable === false && [
                            common.backgroundWhite,
                            common.borderNone,
                        ],
                    ]}>
                    {props.leftAccessory && props.leftAccessory(20)}
                    <TextInput
                        ref={ref}
                        style={[
                            fonts.textDark,
                            fonts.size_14,
                            props?.customStyle?.text,
                            layout.flex_1,
                            props.isError && fonts.textError,
                            props.multiline && [
                                gutters.marginVertical_12,
                                { height: TEXT_MULTILINE_HEIGHT },
                                !!props.height && { height: props.height },
                            ],
                            !props.multiline &&
                            !!props.height && [
                                { height: props.height },
                                gutters.paddingVertical_16,
                            ],
                        ]}
                        value={props.value}
                        placeholder={props.placeholder ?? ''}
                        placeholderTextColor={rgba(colors.secondary, 0.7)}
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
                        {...{ props }}
                        {...(props.multiline && { numberOfLines: 5 })}
                    />

                    {props.rightAccessory && props.rightAccessory(20)}
                </View>
                {props.isError && (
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
export default TextInputField;
