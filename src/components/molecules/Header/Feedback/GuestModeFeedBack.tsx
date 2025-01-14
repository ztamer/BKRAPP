import { KeyboardAvoidingView, View } from 'react-native';
import React from 'react';
import { Formik } from 'formik';
import { getDeviceID } from '@/services/appInfo';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { BaseButton } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';

const GuestModeFeedBack = () => {
  const { backgrounds, gutters, layout } = useTheme();
  const { t } = useTranslation(['common']);
  return (
    <View>
      <Formik
        initialValues={{
          phoneNumber: '',
          customerName: '',
          content: '',
          deviceId: getDeviceID(),
        }}>
        {({ values }) => {
          return (
            <View>
              <FormikTextInput
                name={'phoneNumber'}
                label={'Phone number'}
                placeholder={'Phone number'}
                value={values.phoneNumber}
                isBottomSheet
              />
              <FormikTextInput
                name={'customerName'}
                label={'Name'}
                placeholder={'Name'}
                value={values.customerName}
                isBottomSheet
              />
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

export default GuestModeFeedBack;
