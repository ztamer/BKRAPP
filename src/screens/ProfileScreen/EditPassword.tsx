import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { InfoIcon } from '@/components/atoms/Icons';

const EditPassword = ({}: UserProfileScreenProps<Pages.EDIT_PASSWORD>) => {
  const { gutters, borders, layout, fonts, common, colors } = useTheme();
  const [password, setPassword] = useState<string>('');
  const handleSubmitNewPassword = () => {
    // TODO invoke API
  };
  const isValidInput = () => {
    const capitalRegex = /[A-Z]/;
    const smallRegex = /[a-z]/;
    const numberRegex = /[0-9]/;
    const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;

    return (
      capitalRegex.test(password) &&
      smallRegex.test(password) &&
      numberRegex.test(password) &&
      specialCharRegex.test(password)
    );
  };
  const passwordRules = [
    { text: 'Capital and small letters' },
    { text: 'One number' },
    { text: 'One special character' },
  ];

  return (
    <SafeScreen title={'Change password'} displayBackIcon>
      <View
        style={[
          gutters.marginVertical_16,
          common.width90,
          layout.justifyBetween,
          gutters.rowGap_14,
        ]}>
        <BaseText variant={TextVariant.M} textAlign={'left'}>
          Enter new password
        </BaseText>
        <View style={gutters.rowGap_12}>
          <TextInputField
            customStyle={{
              container: {
                width: moderateScale(330),
              },
            }}
            keyboardType={'visible-password'}
            placeholder={'*********'}
            onChangeText={(e: string) => {
              setPassword(e);
            }}
            value={password}
          />
          <View>
            <BaseText
              style={{
                width: moderateScale(330),
              }}
              variant={TextVariant.M}
              color={'gray200'}
              textAlign={'left'}>
              Make sure password includes:
            </BaseText>
            {passwordRules.map((rule, index) => (
              <View key={index} style={[layout.row, layout.selfStart]}>
                <InfoIcon fill={colors.success} onPress={() => {}} />
                <BaseText
                  style={{
                    width: moderateScale(330),
                  }}
                  variant={TextVariant.M}
                  color={'gray200'}
                  textAlign={'left'}>
                  {rule.text}
                </BaseText>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={layout.center}>
        <BaseButton
          label={'Update password'}
          onPress={handleSubmitNewPassword}
          style={[
            borders.rounded_16,
            gutters.marginVertical_16,
            gutters.marginBottom_40,
          ]}
          disabled={!isValidInput()}
          labelStyle={fonts.size_14}
          width={moderateScale(330)}
          height={moderateScale(50)}
        />
      </View>
    </SafeScreen>
  );
};

export default EditPassword;
