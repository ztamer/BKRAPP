import { View, ViewStyle, TextStyle } from 'react-native';
import { useField } from 'formik';
import { TextProps } from '@/components/atoms/TextInput/TextInput';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { InfoIcon } from '@/components/atoms/Icons';
import { useTranslation } from 'react-i18next';

interface WithFormikInputProps extends TextProps {
  name: string;
  style?: ViewStyle | TextStyle;
}

const withFormikInput = <P extends TextProps>(
  Component: React.ComponentType<P>,
) => {
  return ({
    name,
    style,
    placeholder,
    label,
    ...props
  }: WithFormikInputProps & P) => {
    const [field, meta, helpers] = useField(name);
    const { setValue, setTouched } = helpers;
    const { isRTL } = useLanguageOrientation();
    const { colors, layout, gutters } = useTheme();
    const { t } = useTranslation();

    return (
      <View style={[layout.col, gutters.rowGap_5, gutters.marginTop_20]}>
        {label && (
          <View style={[isRTL ? layout.rowReverse : layout.row]}>
            <BaseText
              variant={TextVariant.XM}
              color={'gray500'}
              weight={TextWeight.Regular}>
              {t(label)}
            </BaseText>
          </View>
        )}

        <Component
          {...({ ...props, label: undefined } as P)}
          value={field.value}
          withShadow
          placeholder={placeholder}
          onChange={event => {
            const { text } = event.nativeEvent;
            setValue(text, true);
          }}
          onBlur={() => {
            setTouched(true);
          }}
          customStyle={{
            textContainer: {
              borderColor: '#8ABABF',
              borderRadius: 12,
              height: moderateScale(56),
              ...props.customStyle?.textContainer,
            },
            text: {
              color: colors.dark,
            },
          }}
        />

        {meta.touched && meta.error ? (
          <View
            style={{
              flexDirection: isRTL ? 'row-reverse' : 'row',
              marginTop: 2,
              columnGap: 5,
              alignItems: 'center',
            }}>
            <InfoIcon
              color={colors.error}
              width={12}
              height={12}
              style={{ flex: 0.1 }}
            />
            <BaseText
              variant={TextVariant.S}
              color={'error'}
              style={isRTL && { textAlign: 'right' }}>
              {meta.error}
            </BaseText>
          </View>
        ) : null}
      </View>
    );
  };
};

export default withFormikInput;
