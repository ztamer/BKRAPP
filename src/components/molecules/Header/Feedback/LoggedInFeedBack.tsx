import { View, KeyboardAvoidingView } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import { Formik } from 'formik';
import { getDeviceID } from '@/services/appInfo';
import { moderateScale } from '@/helpers/dim';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { BaseButton } from '@/components/atoms';
import { useTranslation } from 'react-i18next';

const LoggedInFeedBack = () => {
  const { t } = useTranslation();
  const { gutters, layout, backgrounds } = useTheme();

  return (
    <View>
      <Formik
        initialValues={{
          content: '',
          deviceId: getDeviceID(),
        }}>
        {({ values }) => {
          return (
            <View>
              <KeyboardAvoidingView behavior={'padding'}>
                <FormikTextInput
                  name={'content'}
                  label={'Let us know'}
                  placeholder={'Rate your experience'}
                  value={values.content}
                  numberOfLines={5}
                  customStyle={{
                    textContainer: {
                      height: moderateScale(120),
                    },
                  }}
                  multiline
                  isBottomSheet
                />
              </KeyboardAvoidingView>
              <BaseButton
                onPress={() => {}}
                label={t('common:Done')}
                style={[
                  gutters.marginTop_24,
                  gutters.marginBottom_16,
                  gutters.marginHorizontal_10,
                  backgrounds.primary,
                  layout.center,
                  {
                    shadowColor: '#006A73',
                    shadowOffset: {
                      width: 15,
                      height: 4,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 15,
                  },
                ]}
                width={moderateScale(305)}
                height={moderateScale(48)}
                labelStyle={[{ color: '#C3D72D', fontSize: 17 }]}
              />
            </View>
          );
        }}
      </Formik>
    </View>
  );
};

export default LoggedInFeedBack;
