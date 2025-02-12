import { KeyboardAvoidingView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Formik } from 'formik';
import { getDeviceUUIDAsString } from '@/services/appInfo';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { BaseButton } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { FeedbackModule } from '@/store/localStore';
import * as Yup from 'yup';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

const GuestModeFeedBack = () => {
  const { backgrounds, gutters, layout } = useTheme();
  const [deviceId, setDeviceId] = useState('');
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const isFeedbackSubmitting = useSelector(
    FeedbackModule.selectors.isSubmittingFeedback,
  );

  useEffect(() => {
    getDeviceUUIDAsString().then(deviceUUID => setDeviceId(deviceUUID));
  }, []);

  const validationSchema = Yup.object().shape({
    form_comment: Yup.string().required(t('FEEDBACK.FEEDBACK_REQUIRED')),
    form_guest_phone_number: Yup.string().required(
      t('FEEDBACK.PHONE_NUMBER_REQUIRED'),
    ),
    form_guest_username: Yup.string().required(
      t('FEEDBACK.CUSTOMER_NAME_REQUIRED'),
    ),
  });

  return (
    <BottomSheetScrollView
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: 20,
      }}
      keyboardShouldPersistTaps={'handled'}
      nestedScrollEnabled>
      <Formik
        initialValues={{
          form_guest_username: '',
          form_guest_phone_number: '',
          form_comment: '',
          form_customer_type: 'CUSTOMER',
          form_guest_device_id: deviceId ?? '',
          isResolved: true,
          isFeedback: true,
          initiator: 'MOB',
        }}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={values => {
          dispatch(
            FeedbackModule.actions.addFeedbackAction({
              additionalData: { ...values },
              isPublic: true,
            }),
          );
        }}>
        {({ values, submitForm }) => {
          return (
            <>
              <FormikTextInput
                name={'form_guest_phone_number'}
                label={t('FEEDBACK.PHONE_NUMBER')}
                placeholder={t('FEEDBACK.PHONE_NUMBER')}
                value={values.form_guest_phone_number}
                keyboardType={'numeric'}
                isBottomSheet
              />
              <FormikTextInput
                name={'form_guest_username'}
                label={t('FEEDBACK.NAME')}
                placeholder={t('FEEDBACK.NAME')}
                value={values.form_guest_username}
                isBottomSheet
              />
              <KeyboardAvoidingView behavior={'padding'}>
                <FormikTextInput
                  name={'form_comment'}
                  label={t('FEEDBACK.LET_US_KNOW')}
                  placeholder={t('FEEDBACK.RATE_YOUR_EXPERIENCE')}
                  value={values.form_comment}
                  numberOfLines={2}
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
                isLoading={isFeedbackSubmitting}
                onPress={() => {
                  void submitForm();
                }}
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
            </>
          );
        }}
      </Formik>
    </BottomSheetScrollView>
  );
};

export default GuestModeFeedBack;
